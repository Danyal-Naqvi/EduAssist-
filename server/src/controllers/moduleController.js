const { Module } = require('../models');

exports.getAllModules = async (req, res, next) => {
  try {
    const modules = await Module.findAll();
    res.json(modules);
  } catch (error) {
    next(error);
  }
};

exports.getModule = async (req, res, next) => {
  try {
    const module = await Module.findByPk(req.params.id);
    res.json(module);
  } catch (error) {
    next(error);
  }
};
