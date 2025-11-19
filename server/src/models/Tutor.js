const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Tutor = sequelize.define('Tutor', {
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
  registrationNumber: {
    type: DataTypes.STRING,
    unique: true
  },
  bio: {
    type: DataTypes.TEXT
  },
  hourlyRate: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0
  },
  avatar: {
    type: DataTypes.STRING
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  verificationDocuments: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0
  },
  totalSessions: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  completedSessions: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  totalRecommendations: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  competitionPoints: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  badges: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  totalEarnings: {
    type: DataTypes.DECIMAL(12, 2),
    defaultValue: 0
  },
  availableDays: {
    type: DataTypes.ARRAY(DataTypes.INTEGER),
    defaultValue: []
  },
  preferredMode: {
    type: DataTypes.ENUM('online', 'physical', 'both'),
    defaultValue: 'both'
  }
}, {
  timestamps: true,
  tableName: 'tutors'
});

module.exports = Tutor;
