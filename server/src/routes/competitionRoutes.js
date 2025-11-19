const express = require('express');
const competitionController = require('../controllers/competitionController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);

// Get rankings
router.get('/leaderboard', competitionController.getLeaderboard);
router.get('/current', competitionController.getCurrentCompetition);
router.get('/rankings', competitionController.getCurrentRankings);
router.get('/rankings/:month/:year', competitionController.getMonthlyRankings);
router.get('/tutor/:tutorId/rank', competitionController.getTutorRank);
router.get('/top-tutors', competitionController.getTopTutors);

module.exports = router;
