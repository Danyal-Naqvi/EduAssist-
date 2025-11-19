const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Recommendation = sequelize.define('Recommendation', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'students',
      key: 'id'
    }
  },
  tutorId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'tutors',
      key: 'id'
    }
  },
  recommendedToStudentId: {
    type: DataTypes.UUID,
    references: {
      model: 'students',
      key: 'id'
    }
  },
  message: {
    type: DataTypes.TEXT
  }
}, {
  timestamps: true,
  tableName: 'recommendations'
});

module.exports = Recommendation;
