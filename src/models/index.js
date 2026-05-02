const mongoose = require('mongoose');
const { Schema } = mongoose;

// User
const userSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  password_hash: { type: String, required: true },
  is_walker: { type: Boolean, default: false },
  is_active: { type: Boolean, default: true }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// Pet
const petSchema = new Schema({
  owner_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  breed: String,
  dob: Date,
  weight_kg: Number,
  size_category: { type: String, enum: ['small', 'medium', 'large', 'giant'], required: true },
  special_needs: [String],
  photo_url: String,
  is_active: { type: Boolean, default: true }
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// Walker
const walkerSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  bio: String,
  service_radius_km: { type: Number, default: 5 },
  location: {
    lat: Number,
    lng: Number
  },
  accepts_reactive: { type: Boolean, default: false },
  accepts_senior: { type: Boolean, default: false },
  accepts_medical: { type: Boolean, default: false },
  // Denormalized stats
  rating_avg: { type: Number, default: 0 },
  total_walks: { type: Number, default: 0 }
});

// Walker Slot
const walkerSlotSchema = new Schema({
  walker_id: { type: Schema.Types.ObjectId, ref: 'Walker', required: true },
  day_of_week: { type: Number, required: true, min: 0, max: 6 }, // 0=Sunday
  slot_name: { type: String, required: true }, // morning, afternoon, evening
  is_available: { type: Boolean, default: true }
});

// Booking
const bookingSchema = new Schema({
  owner_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  pet_ids: [{ type: Schema.Types.ObjectId, ref: 'Pet', required: true }],
  walker_id: { type: Schema.Types.ObjectId, ref: 'Walker', required: true },
  scheduled_date: { type: Date, required: true },
  slot: { type: String, required: true },
  duration_minutes: { type: Number, default: 30 },
  base_price: { type: Number, required: true },
  discount_applied: { type: Number, default: 0 },
  final_price: { type: Number, required: true },
  pricing_snapshot: { type: Schema.Types.Mixed },
  frequency: { type: String, default: 'once' },
  subscription_id: { type: Schema.Types.ObjectId, ref: 'Subscription' },
  status: { type: String, enum: ['pending', 'confirmed', 'in_progress', 'completed', 'cancelled'], default: 'pending' },
  owner_notes: String,
  cancel_reason: String
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// Walk Session (Live Tracking) - Removed as per requirements

// Subscription
const subscriptionSchema = new Schema({
  owner_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  pet_id: { type: Schema.Types.ObjectId, ref: 'Pet', required: true },
  preferred_walker_id: { type: Schema.Types.ObjectId, ref: 'Walker' },
  frequency: { type: String, enum: ['3x_week', '5x_week', 'daily'], required: true },
  slot_preference: String,
  status: { type: String, enum: ['active', 'paused', 'cancelled'], default: 'active' },
  next_billing_date: Date
}, { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } });

// Review
const reviewSchema = new Schema({
  booking_id: { type: Schema.Types.ObjectId, ref: 'Booking', required: true, unique: true },
  walker_id: { type: Schema.Types.ObjectId, ref: 'Walker', required: true },
  owner_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: String
}, { timestamps: { createdAt: 'created_at' } });

// Transform output to match UUID structures
const transformOptions = {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    delete ret.__v;
    return ret;
  }
};

userSchema.set('toJSON', transformOptions);
petSchema.set('toJSON', transformOptions);
walkerSchema.set('toJSON', transformOptions);
walkerSlotSchema.set('toJSON', transformOptions);
bookingSchema.set('toJSON', transformOptions);
subscriptionSchema.set('toJSON', transformOptions);
reviewSchema.set('toJSON', transformOptions);

module.exports = {
  User: mongoose.model('User', userSchema),
  Pet: mongoose.model('Pet', petSchema),
  Walker: mongoose.model('Walker', walkerSchema),
  WalkerSlot: mongoose.model('WalkerSlot', walkerSlotSchema),
  Booking: mongoose.model('Booking', bookingSchema),
  Subscription: mongoose.model('Subscription', subscriptionSchema),
  Review: mongoose.model('Review', reviewSchema)
};
