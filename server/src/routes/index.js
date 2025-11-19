const express = require('express');
const authRoutes = require('./authRoutes');
const studentRoutes = require('./studentRoutes');
const tutorRoutes = require('./tutorRoutes');
const sessionRoutes = require('./sessionRoutes');
const ratingRoutes = require('./ratingRoutes');
const competitionRoutes = require('./competitionRoutes');
const paymentRoutes = require('./paymentRoutes');
const recommendationRoutes = require('./recommendationRoutes');
const notificationRoutes = require('./notificationRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/students', studentRoutes);
router.use('/tutors', tutorRoutes);
router.use('/sessions', sessionRoutes);
router.use('/ratings', ratingRoutes);
router.use('/competitions', competitionRoutes);
router.use('/payments', paymentRoutes);
router.use('/recommendations', recommendationRoutes);
router.use('/notifications', notificationRoutes);

module.exports = router;
