const paymentService = require('../services/paymentService');

exports.initiatePayment = async (req, res, next) => {
  try {
    const { sessionId, paymentMethod, phoneNumber } = req.body;
    
    const payment = await paymentService.initiatePayment(sessionId, {
      studentId: req.user.studentId,
      paymentMethod,
      phoneNumber
    });
    
    res.status(201).json({
      success: true,
      message: 'Payment initiated successfully',
      data: payment
    });
  } catch (error) {
    next(error);
  }
};

exports.confirmPayment = async (req, res, next) => {
  try {
    const { transactionId, gatewayResponse } = req.body;
    
    const payment = await paymentService.confirmPayment(
      req.params.sessionId,
      transactionId,
      gatewayResponse
    );
    
    res.json({
      success: true,
      message: 'Payment confirmed successfully',
      data: payment
    });
  } catch (error) {
    next(error);
  }
};

exports.releasePayment = async (req, res, next) => {
  try {
    const payment = await paymentService.releasePaymentToTutor(req.params.sessionId);
    
    res.json({
      success: true,
      message: 'Payment released to tutor',
      data: payment
    });
  } catch (error) {
    next(error);
  }
};

exports.refundPayment = async (req, res, next) => {
  try {
    const { reason } = req.body;
    
    const payment = await paymentService.refundPayment(req.params.sessionId, reason);
    
    res.json({
      success: true,
      message: 'Payment refunded successfully',
      data: payment
    });
  } catch (error) {
    next(error);
  }
};

exports.getPaymentDetails = async (req, res, next) => {
  try {
    const { Payment, Session } = require('../models');
    
    const payment = await Payment.findOne({
      where: { sessionId: req.params.sessionId },
      include: [{ model: Session }]
    });
    
    if (!payment) {
      return res.status(404).json({
        success: false,
        message: 'Payment not found'
      });
    }
    
    res.json({
      success: true,
      data: payment
    });
  } catch (error) {
    next(error);
  }
};

exports.getTutorEarnings = async (req, res, next) => {
  try {
    const { tutorId } = req.params;
    const { startDate, endDate } = req.query;
    
    const earnings = await paymentService.getTutorEarnings(tutorId, {
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined
    });
    
    res.json({
      success: true,
      data: earnings
    });
  } catch (error) {
    next(error);
  }
};

exports.getStudentPayments = async (req, res, next) => {
  try {
    const { Payment, Session } = require('../models');
    
    const payments = await Payment.findAll({
      where: { studentId: req.user.studentId },
      include: [
        {
          model: Session,
          include: ['Tutor', 'Module']
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      success: true,
      data: payments
    });
  } catch (error) {
    next(error);
  }
};

exports.getTutorPayments = async (req, res, next) => {
  try {
    const { Payment, Session } = require('../models');
    
    const payments = await Payment.findAll({
      where: { tutorId: req.user.tutorId },
      include: [
        {
          model: Session,
          include: ['Student', 'Module']
        }
      ],
      order: [['createdAt', 'DESC']]
    });
    
    res.json({
      success: true,
      data: payments
    });
  } catch (error) {
    next(error);
  }
};

// Webhook endpoint for payment gateway callbacks
exports.paymentWebhook = async (req, res, next) => {
  try {
    const { provider, transactionId, status, sessionId, response } = req.body;
    
    // Verify webhook signature based on provider
    // TODO: Implement signature verification for each payment gateway
    
    if (status === 'success') {
      await paymentService.confirmPayment(sessionId, transactionId, response);
    } else if (status === 'failed') {
      await paymentService.refundPayment(sessionId, 'Payment failed');
    }
    
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;
