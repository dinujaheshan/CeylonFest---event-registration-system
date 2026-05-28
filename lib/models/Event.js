import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  venue: { type: String, required: true },
  location: { type: String, required: true },
  category: { type: String, required: true, enum: ['Cultural', 'Religious', 'Sports', 'Music', 'Technology', 'Business', 'Food', 'Art', 'Other'] },
  capacity: { type: Number, required: true },
  price: { type: Number, default: 0 },
  imageUrl: { type: String, default: '' },
  featured: { type: Boolean, default: false },
  status: { type: String, enum: ['upcoming', 'ongoing', 'completed'], default: 'upcoming' },
  organizer: { type: String, required: true },
  contactEmail: { type: String },
  contactPhone: { type: String },
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model('Event', EventSchema);
