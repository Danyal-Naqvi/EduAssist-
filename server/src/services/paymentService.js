const { Payment, Session } = require('../models');
const { PAYMENT_STATUS, PLATFORM_COMMISSION } = require('../config/constants');

/**
 * Payment Service
 * Handles payment processing, escrow management, and payment gateway integration
 */

class PaymentService {
  /**
   * Initialize payment for a session
   */
  async initiatePayment(sessionId, paymentData) {
    const { amount, paymentMethod, phoneNumber } = paymentData;

    // Calculate platform fee and tutor amount
    const platformFee = (amount * PLATFORM_COMMISSION) / 100;
    const tutorAmount = amount - platformFee;

    const payment = await Payment.create({
      sessionId,
      studentId: paymentData.studentId,
      tutorId: paymentData.tutorId,
      amount,
      platformFee,
      tutorAmount,
      paymentMethod,
      phoneNumber,
      status: PAYMENT_STATUS.PENDING
    });

    // TODO: Integrate with actual payment gateway (DPO, Flutterwave, Selcom)
    // For now, we'll simulate the payment flow
    const gatewayResponse = await this.processPaymentGateway(payment, paymentMethod, phoneNumber);

    return payment;
  }

  /**
   * Process payment through gateway (placeholder for actual integration)
   */
  async processPaymentGateway(payment, method, phoneNumber) {
    // TODO: Integrate with payment gateway APIs
    // M-Pesa, Airtel Money, Tigo Pesa, or Card processing
    
    // Simulated response
    return {
      success: true,
      transactionId: `TXN${Date.now()}`,
      message: 'Payment initiated successfully'
    };
  }

  /**
   * Confirm payment and hold in escrow
   */
  async confirmPayment(paymentId, transactionId) {
    const payment = await Payment.findByPk(paymentId);
    
    if (!payment) {
      throw new Error('Payment not found');
    }

    await payment.update({
      status: PAYMENT_STATUS.HELD_IN_ESCROW,
      transactionId
    });

    // Update session payment status
    await Session.update(
      { paymentStatus: PAYMENT_STATUS.HELD_IN_ESCROW },
      { where: { id: payment.sessionId } }
    );

    return payment;
  }

  /**
   * Release payment to tutor after successful session
   */
  async releasePaymentToTutor(sessionId) {
    const payment = await Payment.findOne({ where: { sessionId } });
    
    if (!payment) {
      throw new Error('Payment not found');
    }

    if (payment.status !== PAYMENT_STATUS.HELD_IN_ESCROW) {
      throw new Error('Payment not in escrow');
    }

    await payment.update({
      status: 'released',
      releasedAt: new Date()
    });

    // Update session payment status
    await Session.update(
      { paymentStatus: PAYMENT_STATUS.RELEASED_TO_TUTOR },
      { where: { id: sessionId } }
    );

    // TODO: Transfer funds to tutor's account

    return payment;
  }

  /**
   * Refund payment to student
   */
  async refundPayment(sessionId, reason) {
    const payment = await Payment.findOne({ where: { sessionId } });
    
    if (!payment) {
      throw new Error('Payment not found');
    }

    await payment.update({
      status: PAYMENT_STATUS.REFUNDED,
      refundedAt: new Date(),
      refundReason: reason
    });

    // Update session payment status
    await Session.update(
      { paymentStatus: PAYMENT_STATUS.REFUNDED },
      { where: { id: sessionId } }
    );

    // TODO: Process actual refund through payment gateway

    return payment;
  }

  /**
   * Get payment details
   */
  async getPaymentDetails(sessionId) {
    const payment = await Payment.findOne({
      where: { sessionId },
      include: ['Session', 'Student', 'Tutor']
    });

    return payment;
  }

  /**
   * Get tutor earnings
   */
  async getTutorEarnings(tutorId) {
    const payments = await Payment.findAll({
      where: { 
        tutorId,
        status: 'released'
      }
    });

    const totalEarnings = payments.reduce((sum, payment) => {
      return sum + parseFloat(payment.tutorAmount);
    }, 0);

    return {
      totalEarnings,
      totalSessions: payments.length,
      payments
    };
  }
}

module.exports = new PaymentService();
