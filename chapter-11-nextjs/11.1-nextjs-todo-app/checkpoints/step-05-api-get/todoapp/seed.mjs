// Puts four sample tasks in the database. Run it with:  npm run seed
import mongoose from 'mongoose';

await mongoose.connect(process.env.MONGODB_URI);

const tasks = mongoose.connection.collection('tasks');
await tasks.deleteMany({});
await tasks.insertMany([
  { activity: 'Read the Next.js handout' },
  { activity: 'Finish the React Router lab' },
  { activity: 'Buy coffee beans' },
  { activity: 'Plan the team project' },
]);

console.log('Seeded 4 tasks.');
await mongoose.disconnect();
