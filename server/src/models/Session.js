const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Session = sequelize.define('Session', {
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
  moduleId: {
    type: DataTypes.UUID,
    references: {
      model: 'modules',
      key: 'id'
    }
  },
  sessionType: {
    type: DataTypes.ENUM('quick_question', 'full_session', 'group_revision'),
    allowNull: false,
    defaultValue: 'full_session'
  },
  sessionMode: {
    type: DataTypes.ENUM('online', 'physical'),
    allowNull: false,
    defaultValue: 'online'
  },
  location: {
    type: DataTypes.STRING,
    comment: 'Physical location or Zoom link'
  },
  zoomLink: {
    type: DataTypes.STRING
  },
  scheduledDate: {
    type: DataTypes.DATE,
    allowNull: false
  },
  duration: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: 'Duration in minutes'
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'in_progress', 'completed', 'cancelled', 'disputed'),
    defaultValue: 'pending'
  },
  notes: {
    type: DataTypes.TEXT
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  paymentStatus: {
    type: DataTypes.ENUM('pending', 'held_in_escrow', 'released_to_tutor', 'refunded'),
    defaultValue: 'pending'
  },
  paymentMethod: {
    type: DataTypes.ENUM('mpesa', 'airtel_money', 'tigo_pesa', 'card'),
    allowNull: false
  },
  transactionId: {
    type: DataTypes.STRING
  },
  commissionRate: {
    type: DataTypes.DECIMAL(5, 2),
    defaultValue: 15.00,
    comment: 'Platform commission percentage'
  },
  tutorEarnings: {
    type: DataTypes.DECIMAL(10, 2)
  },
  completedAt: {
    type: DataTypes.DATE
  },
  cancelledBy: {
    type: DataTypes.UUID
  },
  cancellationReason: {
    type: DataTypes.TEXT
  }
}, {
  timestamps: true,
  tableName: 'sessions'
});

module.exports = Session;
