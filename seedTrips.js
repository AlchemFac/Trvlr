require('./app_api/models/db');
const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const data = [
  {
    code: 'NEC',
    name: 'Northeast Coast',
    length: '4 nights / 5 days',
    start: '2026-05-15',
    resort: 'Oceanview Resort',
    perPerson: '$799',
    image: 'northeast-coast.jpg',
    description: 'Experience the northeast coastline with scenic views, guided tours, and local cuisine.'
  },
  {
    code: 'SWD',
    name: 'Southwest Desert',
    length: '3 nights / 4 days',
    start: '2026-06-10',
    resort: 'Desert Oasis Lodge',
    perPerson: '$699',
    image: 'southwest-desert.jpg',
    description: 'Explore desert landscapes, hiking trails, and sunset excursions in the southwest.'
  },
  {
    code: 'MNT',
    name: 'Mountain Escape',
    length: '5 nights / 6 days',
    start: '2026-07-01',
    resort: 'Summit Peaks Retreat',
    perPerson: '$999',
    image: 'mountain-escape.jpg',
    description: 'Enjoy mountain scenery, outdoor adventure, and relaxing accommodations.'
  }
];

async function seedDB() {
  try {
    await Trip.deleteMany({});
    await Trip.insertMany(data);
    console.log('Database seeded');
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}

seedDB();