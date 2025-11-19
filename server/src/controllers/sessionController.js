const sessionService = require('../services/sessionService');
const paymentService = require('../services/paymentService');
const competitionService = require('../services/competitionService');
const { SESSION_STATUS } = require('../config/constants');

exports.createSession = async (req, res, next) => {
  try {
    const session = await sessionService.createSession({
      ...req.body,
      studentId: req.user.studentId
    });
    
    res.status(201).json({
      success: true,
      message: 'Session created successfully',
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.confirmSession = async (req, res, next) => {
  try {
    const session = await sessionService.confirmSession(
      req.params.id,
      req.user.tutorId
    );
    
    res.json({
      success: true,
      message: 'Session confirmed',
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.getSession = async (req, res, next) => {
  try {
    const session = await sessionService.getSessionDetails(req.params.id);
    
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }
    
    res.json({
      success: true,
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.updateSession = async (req, res, next) => {
  try {
    const session = await sessionService.getSessionDetails(req.params.id);
    
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    await session.update(req.body);
    
    res.json({
      success: true,
      message: 'Session updated successfully',
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.completeSession = async (req, res, next) => {
  try {
    const session = await sessionService.completeSession(req.params.id);
    
    // Calculate competition points for tutor
    await competitionService.calculateSessionPoints(session.id);
    
    res.json({
      success: true,
      message: 'Session completed successfully',
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.cancelSession = async (req, res, next) => {
  try {
    const { reason } = req.body;
    const session = await sessionService.cancelSession(
      req.params.id,
      req.user.id,
      reason
    );
    
    res.json({
      success: true,
      message: 'Session cancelled successfully',
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.rateSession = async (req, res, next) => {
  try {
    const { rating, feedback } = req.body;
    const session = await sessionService.getSessionDetails(req.params.id);
    
    if (!session) {
      return res.status(404).json({
        success: false,
        message: 'Session not found'
      });
    }

    if (session.status !== SESSION_STATUS.COMPLETED) {
      return res.status(400).json({
        success: false,
        message: 'Can only rate completed sessions'
      });
    }

    await session.update({ rating, feedback });
    
    // Release payment to tutor after rating
    await paymentService.releasePaymentToTutor(session.id);
    
    res.json({
      success: true,
      message: 'Session rated successfully',
      data: session
    });
  } catch (error) {
    next(error);
  }
};

exports.getStudentSessions = async (req, res, next) => {
  try {
    const sessions = await sessionService.getStudentSessions(
      req.user.studentId,
      req.query
    );
    
    res.json({
      success: true,
      data: sessions
    });
  } catch (error) {
    next(error);
  }
};

exports.getTutorSessions = async (req, res, next) => {
  try {
    const sessions = await sessionService.getTutorSessions(
      req.user.tutorId,
      req.query
    );
    
    res.json({
      success: true,
      data: sessions
    });
  } catch (error) {
    next(error);
  }
};
