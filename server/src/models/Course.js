const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Course = sequelize.define('Course', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  code: {
    type: DataTypes.STRING,
    unique: true
  },
  universityId: {
    type: DataTypes.UUID,
    references: {
      model: 'universities',
      key: 'id'
    }
  }
}, {
  timestamps: true,
  tableName: 'courses'
});

module.exports = Course;
