// seed.js: fill the menuitems collection with Alex's menu.  Run:  npm run seed
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');

const items = [
  { name: 'Espresso', price: 3.25, category: 'Coffee' },
  { name: 'Oat Latte', price: 5.5, category: 'Coffee' },
  { name: 'Cold Brew', price: 4.75, category: 'Coffee', available: false },
  { name: 'Green Tea', price: 3.5, category: 'Tea' },
  { name: 'Chai Latte', price: 5.25, category: 'Tea' },
  { name: 'Blueberry Muffin', price: 3.95, category: 'Bakery' },
  { name: 'Butter Croissant', price: 3.75, category: 'Bakery' }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI);
  await MenuItem.deleteMany({});
  const saved = await MenuItem.insertMany(items);
  console.log(`Added ${saved.length} menu items`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
