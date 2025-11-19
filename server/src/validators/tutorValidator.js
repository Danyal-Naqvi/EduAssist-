const { body } = require('express-validator');

exports.updateProfileValidator = [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('phoneNumber').optional().isMobilePhone().withMessage('Invalid phone number'),
  body('hourlyRate').optional().isDecimal().withMessage('Invalid hourly rate'),
  body('bio').optional().isLength({ max: 500 }).withMessage('Bio too long')
];
