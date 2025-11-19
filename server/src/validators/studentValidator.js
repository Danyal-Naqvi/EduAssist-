const { body } = require('express-validator');

exports.updateProfileValidator = [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('phoneNumber').optional().isMobilePhone().withMessage('Invalid phone number'),
  body('yearOfStudy').optional().isInt({ min: 1, max: 7 }).withMessage('Invalid year of study')
];
