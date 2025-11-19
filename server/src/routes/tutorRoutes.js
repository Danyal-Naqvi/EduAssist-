const express = require('express');
const tutorController = require('../controllers/tutorController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/profile', tutorController.getProfile);
router.put('/profile', tutorController.updateProfile);
router.get('/modules', tutorController.getModules);
router.put('/availability', tutorController.updateAvailability);

module.exports = router;
