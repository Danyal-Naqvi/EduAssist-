const { Tutor } = require('../models');

exports.getProfile = async (req, res, next) => {
  try {
    const tutor = await Tutor.findOne({
      where: { userId: req.user.id },
      include: ['University']
    });
    res.json(tutor);
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const tutor = await Tutor.findOne({ where: { userId: req.user.id } });
    await tutor.update(req.body);
    res.json(tutor);
  } catch (error) {
    next(error);
  }
};

exports.getModules = async (req, res, next) => {
  try {
    // Get modules logic
    res.json({ modules: [] });
  } catch (error) {
    next(error);
  }
};

exports.updateAvailability = async (req, res, next) => {
  try {
    // Update availability logic
    res.json({ message: 'Availability updated' });
  } catch (error) {
    next(error);
  }
};
