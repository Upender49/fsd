const mongoose = require('mongoose');

const cameraSchema = new mongoose.Schema({
  main_mp: { type: Number, required: true },
  ultrawide_mp: { type: Number, required: true },
  telephoto_mp: { type: Number, required: true },
  front_mp: { type: Number, required: true }
},{ _id: false });

const productSchema = new mongoose.Schema({
  id: { type: Number },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  release_year: { type: Number, required: true },
  price_usd: { type: Number, required: true },
  display_size_inches: { type: Number, required: true },
  storage_gb: { type: Number, required: true },
  ram_gb: { type: Number, required: true },
  os: { type: String, required: true },
  camera: { type: cameraSchema, required: true },
  battery_capacity_mah: { type: Number, required: true },
  is_5g_supported: { type: Boolean, required: true },
  color: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
