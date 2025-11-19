const express = require('express');
const sessionController = require('../controllers/sessionController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

// Session CRUD
router.post('/', sessionController.createSession);
router.get('/:id', sessionController.getSession);
router.put('/:id', sessionController.updateSession);
router.delete('/:id', sessionController.cancelSession);

// Session actions
router.post('/:id/confirm', sessionController.confirmSession);
router.post('/:id/complete', sessionController.completeSession);
router.post('/:id/rate', sessionController.rateSession);

// Get sessions by user
router.get('/student/my-sessions', sessionController.getStudentSessions);
router.get('/tutor/my-sessions', sessionController.getTutorSessions);

module.exports = router;
