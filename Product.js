const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user:    { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    brand:       { type: String, required: true, trim: true },
    category:    { type: String, required: true },
    description: { type: String, required: true },
    price:       { type: Number, required: true, min: 0 },
    mrp:         { type: Number, required: true, min: 0 },
    discount:    { type: Number, default: 0 },        // percentage
    stock:       { type: Number, required: true, default: 0 },
    images:      [{ type: String }],
    badge:       { type: String, enum: ['sale', 'new', 'hot', ''], default: '' },
    rating:      { type: Number, default: 0 },
    numReviews:  { type: Number, default: 0 },
    reviews:     [reviewSchema],
    tags:        [{ type: String }],
    featured:    { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Auto-compute discount percentage before save
productSchema.pre('save', function (next) {
  if (this.mrp > 0) {
    this.discount = Math.round(((this.mrp - this.price) / this.mrp) * 100);
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
