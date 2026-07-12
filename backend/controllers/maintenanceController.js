const MaintenanceLog = require('../models/MaintenanceLog');
const Vehicle = require('../models/Vehicle');

exports.getAllLogs = async (req, res) => {
  try {
    const logs = await MaintenanceLog.find().populate('vehicle');
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createLog = async (req, res) => {
  try {
    const { vehicle, description, cost } = req.body;
    const log = new MaintenanceLog({ vehicle, description, cost });
    await log.save();
    
    // Status transition 3.6
    await Vehicle.findByIdAndUpdate(vehicle, { status: 'In Shop' });
    
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.closeLog = async (req, res) => {
  try {
    const log = await MaintenanceLog.findById(req.params.id);
    if (!log) return res.status(404).json({ error: 'Log not found' });
    
    log.status = 'Closed';
    await log.save();
    
    // Status transition 3.6 (unless retired, but we assume available for simplicity as per rules)
    await Vehicle.findByIdAndUpdate(log.vehicle, { status: 'Available' });
    
    res.json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
