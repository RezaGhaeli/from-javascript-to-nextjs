import mongoose from 'mongoose';

// One of today's specials at Alex's Café
const specialSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  description: { type: String, default: '' },
});

const Special = mongoose.models.Special || mongoose.model('Special', specialSchema);

export default Special;
