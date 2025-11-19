const { body } = require('express-validator');

exports.createSessionValidator = [
  body('tutorId').isUUID().withMessage('Invalid tutor ID'),
  body('scheduledDate').isISO8601().withMessage('Invalid date'),
  body('duration').isInt({ min: 30 }).withMessage('Duration must be at least 30 minutes')
];
