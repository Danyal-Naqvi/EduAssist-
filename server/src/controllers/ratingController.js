const { Rating } = require('../models');

exports.createRating = async (req, res, next) => {
  try {
    const rating = await Rating.create(req.body);
    res.status(201).json(rating);
  } catch (error) {
    next(error);
  }
};

exports.getTutorRatings = async (req, res, next) => {
  try {
    const ratings = await Rating.findAll({
      where: { tutorId: req.params.tutorId }
    });
    res.json(ratings);
  } catch (error) {
    next(error);
  }
};
