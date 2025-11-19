const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Student = sequelize.define('Student', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  phoneNumber: {
    type: DataTypes.STRING
  },
  universityId: {
    type: DataTypes.UUID,
    references: {
      model: 'universities',
      key: 'id'
    }
  },
  courseId: {
    type: DataTypes.UUID,
    references: {
      model: 'courses',
      key: 'id'
    }
  },
  registrationNumber: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: true
  },
  yearOfStudy: {
    type: DataTypes.INTEGER
  },
  avatar: {
    type: DataTypes.STRING
  },
  totalSessionsBooked: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  totalRecommendations: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  }
}, {
  timestamps: true,
  tableName: 'students'
});

module.exports = Student;
