const express = require('express');
const ratingController = require('../controllers/ratingController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post('/', ratingController.createRating);
router.get('/tutor/:tutorId', ratingController.getTutorRatings);

module.exports = router;
