const { Recommendation, Tutor, Student, User } = require('../models');
const notificationService = require('./notificationService');

class RecommendationService {
  /**
   * Create a recommendation
   */
  async createRecommendation(recommendationData) {
    const { studentId, tutorId, recommendedToStudentId, message } = recommendationData;

    // Create recommendation
    const recommendation = await Recommendation.create({
      studentId,
      tutorId,
      recommendedToStudentId,
      message
    });

    // Update tutor's total recommendations count
    await Tutor.increment('totalRecommendations', { where: { id: tutorId } });

    // Get data for notifications
    const student = await Student.findByPk(studentId);
    const tutor = await Tutor.findByPk(tutorId);
    const recommendedStudent = await Student.findByPk(recommendedToStudentId);

    // Notify tutor
    await notificationService.sendNotification(tutor.userId, {
      type: 'new_recommendation',
      title: 'New Recommendation',
      message: `${student.name} recommended you to ${recommendedStudent.name}`,
      relatedEntityId: recommendation.id,
      relatedEntityType: 'recommendation'
    });

    // Notify recommended student
    await notificationService.sendNotification(recommendedStudent.userId, {
      type: 'new_recommendation',
      title: 'Tutor Recommendation',
      message: `${student.name} recommends ${tutor.name} as a tutor`,
      relatedEntityId: recommendation.id,
      relatedEntityType: 'recommendation'
    });

    return recommendation;
  }

  /**
   * Get recommendations made by a student
   */
  async getRecommendationsByStudent(studentId) {
    const recommendations = await Recommendation.findAll({
      where: { studentId },
      include: [
        {
          model: Tutor,
          attributes: ['id', 'name', 'email', 'profilePicture', 'rating']
        },
        {
          model: Student,
          as: 'recommendedToStudent',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return recommendations;
  }

  /**
   * Get recommendations for a tutor
   */
  async getRecommendationsForTutor(tutorId) {
    const recommendations = await Recommendation.findAll({
      where: { tutorId },
      include: [
        {
          model: Student,
          attributes: ['id', 'name', 'email', 'profilePicture']
        },
        {
          model: Student,
          as: 'recommendedToStudent',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return recommendations;
  }

  /**
   * Get recommendations received by a student
   */
  async getRecommendationsReceivedByStudent(studentId) {
    const recommendations = await Recommendation.findAll({
      where: { recommendedToStudentId: studentId },
      include: [
        {
          model: Student,
          attributes: ['id', 'name', 'email', 'profilePicture']
        },
        {
          model: Tutor,
          attributes: ['id', 'name', 'email', 'profilePicture', 'rating', 'completedSessions', 'badges']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    return recommendations;
  }

  /**
   * Delete recommendation
   */
  async deleteRecommendation(recommendationId, studentId) {
    const recommendation = await Recommendation.findOne({
      where: { id: recommendationId, studentId }
    });

    if (!recommendation) {
      throw new Error('Recommendation not found or unauthorized');
    }

    // Decrement tutor's recommendation count
    await Tutor.decrement('totalRecommendations', { where: { id: recommendation.tutorId } });

    await recommendation.destroy();
  }

  /**
   * Get recommendation statistics for a tutor
   */
  async getRecommendationStats(tutorId) {
    const total = await Recommendation.count({ where: { tutorId } });
    
    // Get recommendations by month for the last 6 months
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const recentRecommendations = await Recommendation.findAll({
      where: {
        tutorId,
        createdAt: {
          [Op.gte]: sixMonthsAgo
        }
      },
      attributes: [
        [Recommendation.sequelize.fn('DATE_TRUNC', 'month', Recommendation.sequelize.col('createdAt')), 'month'],
        [Recommendation.sequelize.fn('COUNT', '*'), 'count']
      ],
      group: ['month'],
      order: [[Recommendation.sequelize.fn('DATE_TRUNC', 'month', Recommendation.sequelize.col('createdAt')), 'ASC']]
    });

    return {
      total,
      byMonth: recentRecommendations.map(r => ({
        month: r.dataValues.month,
        count: parseInt(r.dataValues.count)
      }))
    };
  }

  /**
   * Check if student has already recommended a tutor to another student
   */
  async hasRecommended(studentId, tutorId, recommendedToStudentId) {
    const existing = await Recommendation.findOne({
      where: {
        studentId,
        tutorId,
        recommendedToStudentId
      }
    });

    return !!existing;
  }
}

module.exports = new RecommendationService();
