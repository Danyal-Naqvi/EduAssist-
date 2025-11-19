const { Student } = require('../models');

exports.getProfile = async (req, res, next) => {
  try {
    const student = await Student.findOne({
      where: { userId: req.user.id },
      include: ['University', 'Course']
    });
    res.json(student);
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const student = await Student.findOne({ where: { userId: req.user.id } });
    await student.update(req.body);
    res.json(student);
  } catch (error) {
    next(error);
  }
};

exports.searchTutors = async (req, res, next) => {
  try {
    // Search logic
    res.json({ tutors: [] });
  } catch (error) {
    next(error);
  }
};
