const FuelLog = require('../models/FuelLog');

exports.getAllFuelLogs = async (req, res) => {
  try {
    const logs = await FuelLog.find().populate('vehicle').populate('trip');
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createFuelLog = async (req, res) => {
  try {
    const log = new FuelLog(req.body);
    await log.save();
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
