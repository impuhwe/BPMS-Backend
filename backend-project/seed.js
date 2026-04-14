const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('./models/User');
const Owner = require('./models/Owner');
const Bus = require('./models/Bus');
const ParkingSpace = require('./models/ParkingSpace');

const seedData = async () => {
  try {
    // Connect to DB
    await mongoose.connect(process.env.MONGODB_URL);

    // Clear existing data
    await User.deleteMany({});
    await Owner.deleteMany({});
    await Bus.deleteMany({});
    await ParkingSpace.deleteMany({});

    console.log('Old data cleared');

    // Create default admin user
    const admin = new User({
      username: 'admin',
      password: 'password123456'
    });

    await admin.save();
    console.log('Admin user created');

    // Create default owners
    const owners = [
      {
        name: 'John Doe',
        phone: '0781111111'
      },
      {
        name: 'Jane Smith',
        phone: '0782222222'
      }
    ];

    const createdOwners = await Owner.insertMany(owners);
    console.log('Owners created');

    // Create default buses
    const buses = [
      {
        plateNumber: 'RAA123A',
        busType: 'Coaster',
        owner: createdOwners[0]._id
      },
      {
        plateNumber: 'RAB456B',
        busType: 'Mini Bus',
        owner: createdOwners[1]._id
      }
    ];

    await Bus.insertMany(buses);
    console.log('Buses created');

    // Create default parking spaces
    const spaces = [
      {
        spaceNumber: 1,
        location: 'Zone A',
        pricePerDay: 5000
      },
      {
        spaceNumber: 2,
        location: 'Zone B',
        pricePerDay: 7000
      },
      {
        spaceNumber: 3,
        location: 'Zone C',
        pricePerDay: 6000
      }
    ];

    await ParkingSpace.insertMany(spaces);
    console.log('Parking spaces created');

    console.log('🌱 Database seeded successfully');
    process.exit();

  } catch (error) {
    console.error('Error seeding database', error);
    process.exit(1);
  }
};

seedData();