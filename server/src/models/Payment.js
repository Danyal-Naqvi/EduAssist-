const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Payment = sequelize.define('Payment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  sessionId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: 'sessions',
      key: 'id'
    }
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
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  platformFee: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  tutorAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  paymentMethod: {
    type: DataTypes.ENUM('mpesa', 'airtel_money', 'tigo_pesa', 'card'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'held_in_escrow', 'released', 'refunded', 'failed'),
    defaultValue: 'pending'
  },
  transactionId: {
    type: DataTypes.STRING,
    unique: true
  },
  phoneNumber: {
    type: DataTypes.STRING
  },
  gatewayResponse: {
    type: DataTypes.JSONB
  },
  releasedAt: {
    type: DataTypes.DATE
  },
  refundedAt: {
    type: DataTypes.DATE
  },
  refundReason: {
    type: DataTypes.TEXT
  }
}, {
  timestamps: true,
  tableName: 'payments'
});

module.exports = Payment;
