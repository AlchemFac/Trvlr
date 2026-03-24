const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('./app_server/models/db');
const Trip = require('./app_server/models/travlr');

const tripsPath = path.join(__dirname, 'trips.json');

fs.readFile(tripsPath, 'utf8', async (err, data) => {
  if (err) {
    console.error('Error reading trips.json:', err);
    process.exit(1);
  }

  try {
    const trips = JSON.parse(data);

    await Trip.deleteMany({});
    await Trip.insertMany(trips);

    console.log('Trips collection seeded successfully');
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
});