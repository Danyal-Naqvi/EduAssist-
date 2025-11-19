const { Session, Student, Tutor, Module, Payment } = require('../models');
const zoomService = require('./zoomService');
const paymentService = require('./paymentService');
const notificationService = require('./notificationService');
const { SESSION_STATUS, SESSION_MODES } = require('../config/constants');

class SessionService {
  /**
   * Create a new session
   */
  async createSession(sessionData) {
    const {
      studentId,
      tutorId,
      moduleId,
      sessionType,
      sessionMode,
      scheduledDate,
      duration,
      location,
      notes,
      price,
      paymentMethod,
      phoneNumber
    } = sessionData;

    // Create session
    const session = await Session.create({
      studentId,
      tutorId,
      moduleId,
      sessionType,
      sessionMode,
      scheduledDate,
      duration,
      location,
      notes,
      price,
      paymentMethod,
      status: SESSION_STATUS.PENDING
    });

    // Generate Zoom link if online session
    if (sessionMode === SESSION_MODES.ONLINE) {
      const tutor = await Tutor.findByPk(tutorId);
      const student = await Student.findByPk(studentId);
      
      const zoomData = await zoomService.generateZoomLink({
        sessionId: session.id,
        tutorName: tutor.name,
        studentName: student.name,
        scheduledDate
      });

      await session.update({ zoomLink: zoomData.zoomLink });
    }

    // Initialize payment
    await paymentService.initiatePayment(session.id, {
      studentId,
      tutorId,
      amount: price,
      paymentMethod,
      phoneNumber
    });

    // Send notification to tutor
    await notificationService.sendNotification(tutor.userId, {
      type: 'session_request',
      title: 'New Session Request',
      message: `You have a new session request from ${student.name}`,
      relatedEntityId: session.id,
      relatedEntityType: 'session'
    });

    return session;
  }

  /**
   * Confirm session (by tutor)
   */
  async confirmSession(sessionId, tutorId) {
    const session = await Session.findByPk(sessionId);
    
    if (!session) {
      throw new Error('Session not found');
    }

    if (session.tutorId !== tutorId) {
      throw new Error('Unauthorized');
    }

    if (session.status !== SESSION_STATUS.PENDING) {
      throw new Error('Session cannot be confirmed');
    }

    await session.update({ status: SESSION_STATUS.CONFIRMED });

    // Notify student
    const tutor = await Tutor.findByPk(tutorId);
    const student = await Student.findByPk(session.studentId);
    
    await notificationService.sendNotification(student.userId, {
      type: 'session_confirmed',
      title: 'Session Confirmed',
      message: `${tutor.name} has confirmed your session`,
      relatedEntityId: sessionId,
      relatedEntityType: 'session'
    });

    return session;
  }

  /**
   * Complete session
   */
  async completeSession(sessionId) {
    const session = await Session.findByPk(sessionId);
    
    if (!session) {
      throw new Error('Session not found');
    }

    await session.update({
      status: SESSION_STATUS.COMPLETED,
      completedAt: new Date()
    });

    // Update tutor stats
    await Tutor.increment('completedSessions', { where: { id: session.tutorId } });

    return session;
  }

  /**
   * Cancel session
   */
  async cancelSession(sessionId, userId, reason) {
    const session = await Session.findByPk(sessionId);
    
    if (!session) {
      throw new Error('Session not found');
    }

    await session.update({
      status: SESSION_STATUS.CANCELLED,
      cancelledBy: userId,
      cancellationReason: reason
    });

    // Refund payment
    await paymentService.refundPayment(sessionId, reason);

    return session;
  }

  /**
   * Get session details
   */
  async getSessionDetails(sessionId) {
    const session = await Session.findByPk(sessionId, {
      include: [
        { model: Student, include: ['University'] },
        { model: Tutor, include: ['University'] },
        { model: Module },
        { model: Payment }
      ]
    });

    return session;
  }

  /**
   * Get sessions by student
   */
  async getStudentSessions(studentId, filters = {}) {
    const where = { studentId };
    
    if (filters.status) {
      where.status = filters.status;
    }

    const sessions = await Session.findAll({
      where,
      include: [
        { model: Tutor, include: ['University'] },
        { model: Module }
      ],
      order: [['scheduledDate', 'DESC']]
    });

    return sessions;
  }

  /**
   * Get sessions by tutor
   */
  async getTutorSessions(tutorId, filters = {}) {
    const where = { tutorId };
    
    if (filters.status) {
      where.status = filters.status;
    }

    const sessions = await Session.findAll({
      where,
      include: [
        { model: Student, include: ['University'] },
        { model: Module }
      ],
      order: [['scheduledDate', 'DESC']]
    });

    return sessions;
  }

  /**
   * Update session status
   */
  async updateSessionStatus(sessionId, status) {
    const session = await Session.findByPk(sessionId);
    await session.update({ status });
    return session;
  }
}

module.exports = new SessionService();
