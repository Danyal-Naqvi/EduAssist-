const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Notification = sequelize.define('Notification', {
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
  type: {
    type: DataTypes.ENUM(
      'session_request',
      'session_confirmed',
      'session_cancelled',
      'session_completed',
      'payment_received',
      'new_rating',
      'new_recommendation',
      'competition_won'
    ),
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  relatedEntityId: {
    type: DataTypes.UUID,
    comment: 'ID of related session, rating, etc.'
  },
  relatedEntityType: {
    type: DataTypes.STRING,
    comment: 'Type of related entity (session, rating, etc.)'
  }
}, {
  timestamps: true,
  tableName: 'notifications'
});

module.exports = Notification;
