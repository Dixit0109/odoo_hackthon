const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const Driver = require('./models/Driver');
const Trip = require('./models/Trip');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    // Clear DB
    await User.deleteMany();
    await Vehicle.deleteMany();
    await Driver.deleteMany();
    await Trip.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const pass = await bcrypt.hash('password123', salt);

    // Create Users
    await User.create([
      { name: 'Alice (Fleet Mgr)', email: 'manager@test.com', password: pass, role: 'Fleet Manager' },
      { name: 'Bob (Driver)', email: 'driver@test.com', password: pass, role: 'Driver' },
      { name: 'Charlie (Safety)', email: 'safety@test.com', password: pass, role: 'Safety Officer' },
      { name: 'Dave (Finance)', email: 'finance@test.com', password: pass, role: 'Financial Analyst' },
    ]);

    // Create Vehicles
    const v1 = await Vehicle.create({ registrationNumber: 'VAN-05', nameModel: 'Ford Transit', type: 'Van', maxLoadCapacity: 500, acquisitionCost: 40000, status: 'Available' });
    const v2 = await Vehicle.create({ registrationNumber: 'TRUCK-04', nameModel: 'Volvo FH16', type: 'Truck', maxLoadCapacity: 15000, acquisitionCost: 120000, status: 'Available' });
    const v3 = await Vehicle.create({ registrationNumber: 'VAN-06', nameModel: 'Mercedes Sprinter', type: 'Van', maxLoadCapacity: 800, acquisitionCost: 50000, status: 'In Shop' });

    // Create Drivers
    const d1 = await Driver.create({ name: 'Alex', licenseNumber: 'DL-12345', licenseCategory: 'Commercial', licenseExpiryDate: new Date('2030-01-01'), contactNumber: '555-1234', status: 'Available' });
    const d2 = await Driver.create({ name: 'Suresh', licenseNumber: 'DL-98765', licenseCategory: 'Commercial Heavy', licenseExpiryDate: new Date('2028-05-15'), contactNumber: '555-9876', status: 'Available' });
    const d3 = await Driver.create({ name: 'Raven', licenseNumber: 'DL-44444', licenseCategory: 'Commercial', licenseExpiryDate: new Date('2026-12-31'), contactNumber: '555-4444', status: 'Suspended' });

    // Create Trips
    await Trip.create({
      source: 'Gandhinagar Depot',
      destination: 'Ahmedabad Hub',
      vehicle: v1._id,
      driver: d1._id,
      cargoWeight: 450,
      plannedDistance: 45,
      status: 'Dispatched'
    });
    
    // Update status to match trip dispatched
    await Vehicle.findByIdAndUpdate(v1._id, { status: 'On Trip' });
    await Driver.findByIdAndUpdate(d1._id, { status: 'On Trip' });

    console.log('Database Seeded Successfully!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
