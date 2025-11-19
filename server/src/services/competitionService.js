const { Tutor, Session, Payment, Recommendation } = require('../models');
const { Op } = require('sequelize');
const notificationService = require('./notificationService');
const { COMPETITION_CATEGORIES, TUTOR_BADGES, SESSION_STATUS } = require('../config/constants');

class CompetitionService {
  /**
   * Calculate monthly rankings for all categories
   */
  async calculateMonthlyRankings(month, year) {
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    const rankings = {
      [COMPETITION_CATEGORIES.TOP_TUTOR]: await this.getTopTutor(startDate, endDate),
      [COMPETITION_CATEGORIES.MOST_RECOMMENDED]: await this.getMostRecommended(startDate, endDate),
      [COMPETITION_CATEGORIES.SUBJECT_EXPERT]: await this.getSubjectExperts(startDate, endDate),
      [COMPETITION_CATEGORIES.TOP_EARNER]: await this.getTopEarner(startDate, endDate)
    };

    // Award badges and notify winners
    await this.awardBadgesAndNotify(rankings, month, year);

    return rankings;
  }

  /**
   * Get top tutor based on competition points
   */
  async getTopTutor(startDate, endDate) {
    const tutors = await Tutor.findAll({
      where: {
        isActive: true
      },
      order: [['competitionPoints', 'DESC']],
      limit: 10,
      attributes: [
        'id',
        'name',
        'email',
        'profilePicture',
        'competitionPoints',
        'rating',
        'completedSessions',
        'badges'
      ]
    });

    return tutors;
  }

  /**
   * Get most recommended tutors
   */
  async getMostRecommended(startDate, endDate) {
    const tutors = await Tutor.findAll({
      where: {
        isActive: true
      },
      include: [
        {
          model: Recommendation,
          where: {
            createdAt: {
              [Op.between]: [startDate, endDate]
            }
          },
          required: false
        }
      ],
      order: [['totalRecommendations', 'DESC']],
      limit: 10
    });

    return tutors.map(tutor => ({
      id: tutor.id,
      name: tutor.name,
      email: tutor.email,
      profilePicture: tutor.profilePicture,
      totalRecommendations: tutor.totalRecommendations,
      rating: tutor.rating,
      badges: tutor.badges
    }));
  }

  /**
   * Get subject experts (top rated in each module)
   */
  async getSubjectExperts(startDate, endDate) {
    // Get top tutors grouped by module
    const sessions = await Session.findAll({
      where: {
        status: SESSION_STATUS.COMPLETED,
        completedAt: {
          [Op.between]: [startDate, endDate]
        }
      },
      include: [
        {
          model: Tutor,
          where: { isActive: true }
        }
      ],
      attributes: ['moduleId', 'tutorId', 'rating'],
      group: ['moduleId', 'tutorId'],
      order: [['rating', 'DESC']]
    });

    // Group by module and get top tutor for each
    const expertsByModule = {};
    sessions.forEach(session => {
      const moduleId = session.moduleId;
      if (!expertsByModule[moduleId] || 
          session.rating > expertsByModule[moduleId].rating) {
        expertsByModule[moduleId] = {
          tutorId: session.tutorId,
          tutor: session.Tutor,
          rating: session.rating
        };
      }
    });

    return Object.values(expertsByModule).map(expert => ({
      id: expert.tutor.id,
      name: expert.tutor.name,
      email: expert.tutor.email,
      profilePicture: expert.tutor.profilePicture,
      rating: expert.rating,
      badges: expert.tutor.badges
    }));
  }

  /**
   * Get top earner
   */
  async getTopEarner(startDate, endDate) {
    const payments = await Payment.findAll({
      where: {
        status: 'released',
        releasedAt: {
          [Op.between]: [startDate, endDate]
        }
      },
      include: [
        {
          model: Tutor,
          where: { isActive: true }
        }
      ],
      attributes: [
        'tutorId',
        [Tutor.sequelize.fn('SUM', Tutor.sequelize.col('tutorAmount')), 'totalEarned']
      ],
      group: ['tutorId'],
      order: [[Tutor.sequelize.fn('SUM', Tutor.sequelize.col('tutorAmount')), 'DESC']],
      limit: 10,
      raw: true
    });

    const tutorIds = payments.map(p => p.tutorId);
    const tutors = await Tutor.findAll({
      where: { id: tutorIds }
    });

    return payments.map(payment => {
      const tutor = tutors.find(t => t.id === payment.tutorId);
      return {
        id: tutor.id,
        name: tutor.name,
        email: tutor.email,
        profilePicture: tutor.profilePicture,
        totalEarned: payment.totalEarned,
        badges: tutor.badges
      };
    });
  }

  /**
   * Award badges to winners
   */
  async awardBadgesAndNotify(rankings, month, year) {
    const monthName = new Date(year, month - 1).toLocaleString('default', { month: 'long' });

    // Award Top Tutor badge
    if (rankings[COMPETITION_CATEGORIES.TOP_TUTOR].length > 0) {
      const topTutor = rankings[COMPETITION_CATEGORIES.TOP_TUTOR][0];
      await this.awardBadge(topTutor.id, TUTOR_BADGES.TOP_TUTOR);
      await notificationService.sendNotification(topTutor.userId, {
        type: 'competition_won',
        title: `🏆 ${monthName} Top Tutor!`,
        message: `Congratulations! You are the Top Tutor for ${monthName} ${year}!`,
        relatedEntityType: 'competition',
        relatedEntityId: `${COMPETITION_CATEGORIES.TOP_TUTOR}_${month}_${year}`
      });
    }

    // Award Most Recommended badge
    if (rankings[COMPETITION_CATEGORIES.MOST_RECOMMENDED].length > 0) {
      const mostRecommended = rankings[COMPETITION_CATEGORIES.MOST_RECOMMENDED][0];
      await this.awardBadge(mostRecommended.id, TUTOR_BADGES.MOST_RECOMMENDED);
      await notificationService.sendNotification(mostRecommended.userId, {
        type: 'competition_won',
        title: `⭐ ${monthName} Most Recommended!`,
        message: `Congratulations! You are the Most Recommended Tutor for ${monthName} ${year}!`,
        relatedEntityType: 'competition',
        relatedEntityId: `${COMPETITION_CATEGORIES.MOST_RECOMMENDED}_${month}_${year}`
      });
    }

    // Award Subject Expert badges
    const experts = rankings[COMPETITION_CATEGORIES.SUBJECT_EXPERT];
    for (const expert of experts) {
      await this.awardBadge(expert.id, TUTOR_BADGES.SUBJECT_EXPERT);
      await notificationService.sendNotification(expert.userId, {
        type: 'competition_won',
        title: `📚 ${monthName} Subject Expert!`,
        message: `Congratulations! You are a Subject Expert for ${monthName} ${year}!`,
        relatedEntityType: 'competition',
        relatedEntityId: `${COMPETITION_CATEGORIES.SUBJECT_EXPERT}_${month}_${year}`
      });
    }

    // Award Top Earner badge
    if (rankings[COMPETITION_CATEGORIES.TOP_EARNER].length > 0) {
      const topEarner = rankings[COMPETITION_CATEGORIES.TOP_EARNER][0];
      await this.awardBadge(topEarner.id, TUTOR_BADGES.TOP_EARNER);
      await notificationService.sendNotification(topEarner.userId, {
        type: 'competition_won',
        title: `💰 ${monthName} Top Earner!`,
        message: `Congratulations! You are the Top Earner for ${monthName} ${year}!`,
        relatedEntityType: 'competition',
        relatedEntityId: `${COMPETITION_CATEGORIES.TOP_EARNER}_${month}_${year}`
      });
    }
  }

  /**
   * Award badge to tutor
   */
  async awardBadge(tutorId, badge) {
    const tutor = await Tutor.findByPk(tutorId);
    
    if (!tutor.badges.includes(badge)) {
      const updatedBadges = [...tutor.badges, badge];
      await tutor.update({ badges: updatedBadges });
    }
  }

  /**
   * Update competition points for tutor
   */
  async updateCompetitionPoints(tutorId, points) {
    await Tutor.increment('competitionPoints', {
      by: points,
      where: { id: tutorId }
    });
  }

  /**
   * Calculate points based on session completion
   */
  async calculateSessionPoints(sessionId) {
    const session = await Session.findByPk(sessionId);
    
    let points = 10; // Base points for completion
    
    // Bonus for high ratings
    if (session.rating >= 4.5) {
      points += 5;
    } else if (session.rating >= 4.0) {
      points += 3;
    }

    await this.updateCompetitionPoints(session.tutorId, points);
  }

  /**
   * Get current month rankings (live leaderboard)
   */
  async getCurrentRankings() {
    const now = new Date();
    const month = now.getMonth() + 1;
    const year = now.getFullYear();
    
    return await this.calculateMonthlyRankings(month, year);
  }

  /**
   * Get tutor's rank in each category
   */
  async getTutorRank(tutorId) {
    const now = new Date();
    const rankings = await this.calculateMonthlyRankings(now.getMonth() + 1, now.getFullYear());
    
    const tutorRanks = {};
    
    for (const [category, tutors] of Object.entries(rankings)) {
      const rank = tutors.findIndex(t => t.id === tutorId) + 1;
      tutorRanks[category] = rank || 'Not Ranked';
    }

    return tutorRanks;
  }

  // Legacy methods for backward compatibility
  async updateLeaderboard() {
    const now = new Date();
    return await this.calculateMonthlyRankings(now.getMonth() + 1, now.getFullYear());
  }

  async getTopTutors(limit = 10) {
    return await Tutor.findAll({
      order: [['competitionPoints', 'DESC']],
      limit,
      where: { isActive: true }
    });
  }
}

module.exports = new CompetitionService();
