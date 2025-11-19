const competitionService = require('../services/competitionService');

exports.getCurrentRankings = async (req, res, next) => {
  try {
    const rankings = await competitionService.getCurrentRankings();
    
    res.json({
      success: true,
      data: rankings
    });
  } catch (error) {
    next(error);
  }
};

exports.getLeaderboard = async (req, res, next) => {
  try {
    const rankings = await competitionService.getCurrentRankings();
    
    res.json({
      success: true,
      data: rankings
    });
  } catch (error) {
    next(error);
  }
};

exports.getMonthlyRankings = async (req, res, next) => {
  try {
    const { month, year } = req.params;
    
    const rankings = await competitionService.calculateMonthlyRankings(
      parseInt(month),
      parseInt(year)
    );
    
    res.json({
      success: true,
      data: rankings
    });
  } catch (error) {
    next(error);
  }
};

exports.getTutorRank = async (req, res, next) => {
  try {
    const { tutorId } = req.params;
    
    const ranks = await competitionService.getTutorRank(tutorId);
    
    res.json({
      success: true,
      data: ranks
    });
  } catch (error) {
    next(error);
  }
};

exports.getTopTutors = async (req, res, next) => {
  try {
    const { limit } = req.query;
    
    const tutors = await competitionService.getTopTutors(parseInt(limit) || 10);
    
    res.json({
      success: true,
      data: tutors
    });
  } catch (error) {
    next(error);
  }
};

exports.getCurrentCompetition = async (req, res, next) => {
  try {
    const rankings = await competitionService.getCurrentRankings();
    
    res.json({
      success: true,
      data: rankings
    });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
