const express = require('express');
const studentController = require('../controllers/studentController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/profile', studentController.getProfile);
router.put('/profile', studentController.updateProfile);
router.get('/tutors', studentController.searchTutors);

module.exports = router;
