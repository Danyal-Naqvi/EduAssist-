const { Tutor, Module } = require('../models');
const { Op } = require('sequelize');

exports.searchTutors = async (filters) => {
  const { subject, university, availability } = filters;
  
  const whereClause = {};
  
  if (university) {
    whereClause.universityId = university;
  }

  return await Tutor.findAll({
    where: whereClause,
    include: ['University']
  });
};
