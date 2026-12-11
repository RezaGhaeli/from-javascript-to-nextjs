// Puts four specials in the database. Run it with:  npm run seed
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);

const specials = mongoose.connection.collection('specials');
await specials.deleteMany({});
await specials.insertMany([
  { name: 'Maple Latte', price: 5.25, description: 'Espresso, steamed milk and real maple syrup.' },
  { name: 'Pumpkin Spice Chai', price: 4.95, description: 'Black tea, warm spices and pumpkin.' },
  { name: 'Cranberry Scone', price: 3.75, description: 'Baked this morning, with orange glaze.' },
  { name: 'Hot Chocolate', price: 4.25, description: 'Dark chocolate and a cloud of whipped cream.' },
]);

console.log('Seeded 4 specials.');
await mongoose.disconnect();
