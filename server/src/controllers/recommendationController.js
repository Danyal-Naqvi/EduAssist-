const recommendationService = require('../services/recommendationService');

exports.createRecommendation = async (req, res, next) => {
  try {
    const { tutorId, recommendedToStudentId, message } = req.body;
    
    // Check if already recommended
    const hasRecommended = await recommendationService.hasRecommended(
      req.user.studentId,
      tutorId,
      recommendedToStudentId
    );
    
    if (hasRecommended) {
      return res.status(400).json({
        success: false,
        message: 'You have already recommended this tutor to this student'
      });
    }
    
    const recommendation = await recommendationService.createRecommendation({
      studentId: req.user.studentId,
      tutorId,
      recommendedToStudentId,
      message
    });
    
    res.status(201).json({
      success: true,
      message: 'Recommendation created successfully',
      data: recommendation
    });
  } catch (error) {
    next(error);
  }
};

exports.getMyRecommendations = async (req, res, next) => {
  try {
    const recommendations = await recommendationService.getRecommendationsByStudent(
      req.user.studentId
    );
    
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
};

exports.getReceivedRecommendations = async (req, res, next) => {
  try {
    const recommendations = await recommendationService.getRecommendationsReceivedByStudent(
      req.user.studentId
    );
    
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
};

exports.getTutorRecommendations = async (req, res, next) => {
  try {
    const { tutorId } = req.params;
    
    const recommendations = await recommendationService.getRecommendationsForTutor(tutorId);
    
    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    next(error);
  }
};

exports.getRecommendationStats = async (req, res, next) => {
  try {
    const { tutorId } = req.params;
    
    const stats = await recommendationService.getRecommendationStats(tutorId);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
};

exports.deleteRecommendation = async (req, res, next) => {
  try {
    await recommendationService.deleteRecommendation(
      req.params.id,
      req.user.studentId
    );
    
    res.json({
      success: true,
      message: 'Recommendation deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
