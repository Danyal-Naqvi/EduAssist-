const User = require('./User');
const Student = require('./Student');
const Tutor = require('./Tutor');
const University = require('./University');
const Course = require('./Course');
const Module = require('./Module');
const Session = require('./Session');
const Rating = require('./Rating');
const Availability = require('./Availability');
const Competition = require('./Competition');
const Payment = require('./Payment');
const Recommendation = require('./Recommendation');
const Notification = require('./Notification');
const TutorModule = require('./TutorModule');
const { sequelize } = require('../config/database');

// Define associations
User.hasOne(Student, { foreignKey: 'userId', as: 'studentProfile' });
Student.belongsTo(User, { foreignKey: 'userId' });

User.hasOne(Tutor, { foreignKey: 'userId', as: 'tutorProfile' });
Tutor.belongsTo(User, { foreignKey: 'userId' });

User.hasMany(Notification, { foreignKey: 'userId' });
Notification.belongsTo(User, { foreignKey: 'userId' });

University.hasMany(Student, { foreignKey: 'universityId' });
Student.belongsTo(University, { foreignKey: 'universityId' });

University.hasMany(Tutor, { foreignKey: 'universityId' });
Tutor.belongsTo(University, { foreignKey: 'universityId' });

University.hasMany(Course, { foreignKey: 'universityId' });
Course.belongsTo(University, { foreignKey: 'universityId' });

Course.hasMany(Module, { foreignKey: 'courseId' });
Module.belongsTo(Course, { foreignKey: 'courseId' });

Student.hasMany(Session, { foreignKey: 'studentId' });
Session.belongsTo(Student, { foreignKey: 'studentId' });

Tutor.hasMany(Session, { foreignKey: 'tutorId' });
Session.belongsTo(Tutor, { foreignKey: 'tutorId' });

Module.hasMany(Session, { foreignKey: 'moduleId' });
Session.belongsTo(Module, { foreignKey: 'moduleId' });

Session.hasOne(Rating, { foreignKey: 'sessionId' });
Rating.belongsTo(Session, { foreignKey: 'sessionId' });

Session.hasOne(Payment, { foreignKey: 'sessionId' });
Payment.belongsTo(Session, { foreignKey: 'sessionId' });

Tutor.hasMany(Availability, { foreignKey: 'tutorId' });
Availability.belongsTo(Tutor, { foreignKey: 'tutorId' });

// Tutor-Module many-to-many relationship
Tutor.belongsToMany(Module, { through: TutorModule, foreignKey: 'tutorId', as: 'modules' });
Module.belongsToMany(Tutor, { through: TutorModule, foreignKey: 'moduleId', as: 'tutors' });

// Recommendations
Student.hasMany(Recommendation, { foreignKey: 'studentId', as: 'recommendationsMade' });
Tutor.hasMany(Recommendation, { foreignKey: 'tutorId', as: 'recommendationsReceived' });
Recommendation.belongsTo(Student, { foreignKey: 'studentId' });
Recommendation.belongsTo(Tutor, { foreignKey: 'tutorId' });

module.exports = {
  sequelize,
  User,
  Student,
  Tutor,
  University,
  Course,
  Module,
  Session,
  Rating,
  Availability,
  Competition,
  Payment,
  Recommendation,
  Notification,
  TutorModule
};
