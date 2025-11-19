const express = require('express');
const recommendationController = require('../controllers/recommendationController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

// Recommendation CRUD
router.post('/', recommendationController.createRecommendation);
router.get('/my-recommendations', recommendationController.getMyRecommendations);
router.get('/received', recommendationController.getReceivedRecommendations);
router.get('/tutor/:tutorId', recommendationController.getTutorRecommendations);
router.get('/tutor/:tutorId/stats', recommendationController.getRecommendationStats);
router.delete('/:id', recommendationController.deleteRecommendation);

module.exports = router;
