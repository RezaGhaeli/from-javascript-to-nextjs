import mongoose from 'mongoose';

// Connect once, then reuse the same connection for every request.
export default async function dbConnect() {
  if (mongoose.connection.readyState === 1) {
    return; // 1 = already connected
  }
  await mongoose.connect(process.env.MONGODB_URI);
}
