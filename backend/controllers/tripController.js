const Trip = require('../models/Trip');
const Vehicle = require('../models/Vehicle');
const Driver = require('../models/Driver');

exports.getAllTrips = async (req, res) => {
  try {
    const trips = await Trip.find().populate('vehicle').populate('driver');
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createTrip = async (req, res) => {
  try {
    const { source, destination, vehicle, driver, cargoWeight, plannedDistance } = req.body;
    
    // Validations
    const v = await Vehicle.findById(vehicle);
    if (!v || v.status !== 'Available') return res.status(400).json({ error: 'Vehicle not available' });
    if (cargoWeight > v.maxLoadCapacity) return res.status(400).json({ error: 'Cargo exceeds vehicle capacity' });

    const d = await Driver.findById(driver);
    if (!d || d.status !== 'Available') return res.status(400).json({ error: 'Driver not available' });
    if (d.licenseExpiryDate < new Date()) return res.status(400).json({ error: 'Driver license expired' });

    const trip = new Trip(req.body);
    await trip.save();
    res.status(201).json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.dispatchTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip || trip.status !== 'Draft') return res.status(400).json({ error: 'Invalid trip state for dispatch' });

    trip.status = 'Dispatched';
    await trip.save();
    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'On Trip' });
    await Driver.findByIdAndUpdate(trip.driver, { status: 'On Trip' });
    
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.completeTrip = async (req, res) => {
  try {
    const { finalOdometer, fuelConsumed } = req.body;
    const trip = await Trip.findById(req.params.id);
    if (!trip || trip.status !== 'Dispatched') return res.status(400).json({ error: 'Invalid trip state for completion' });

    trip.status = 'Completed';
    trip.finalOdometer = finalOdometer;
    trip.fuelConsumed = fuelConsumed;
    await trip.save();

    await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available', odometer: finalOdometer });
    await Driver.findByIdAndUpdate(trip.driver, { status: 'Available' });
    
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.cancelTrip = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    
    if (trip.status === 'Dispatched') {
        await Vehicle.findByIdAndUpdate(trip.vehicle, { status: 'Available' });
        await Driver.findByIdAndUpdate(trip.driver, { status: 'Available' });
    }
    
    trip.status = 'Cancelled';
    await trip.save();
    res.json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
