const express = require('express');
const paymentController = require('../controllers/paymentController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

// Payment actions
router.post('/initiate', paymentController.initiatePayment);
router.post('/:sessionId/confirm', paymentController.confirmPayment);
router.post('/:sessionId/release', paymentController.releasePayment);
router.post('/:sessionId/refund', paymentController.refundPayment);

// Get payment details
router.get('/:sessionId', paymentController.getPaymentDetails);
router.get('/tutor/:tutorId/earnings', paymentController.getTutorEarnings);
router.get('/student/my-payments', paymentController.getStudentPayments);
router.get('/tutor/my-payments', paymentController.getTutorPayments);

// Webhook for payment gateways (no auth required)
router.post('/webhook', paymentController.paymentWebhook);

module.exports = router;
