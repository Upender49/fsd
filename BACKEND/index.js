require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const productRoutes = require('./routes/productRoutes');
const Product = require('./models/productModel');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Main Routes
app.use('/products', productRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/products_db';

// Setup connection and optionally seed original DB config
mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    
    // Seed initial JSON data to DB if the collection is empty
    try {
      const count = await Product.countDocuments();
      if (count === 0) {
        const dataPath = path.join(__dirname, 'productDB.json');
        if (fs.existsSync(dataPath)) {
          console.log('Fetching original products data to inject to MongoDB...');
          const productsData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
          await Product.insertMany(productsData);
          console.log('Database seeded successfully from JSON');
        } else {
          console.warn('productDB.json not found. Skipping db seeding.');
        }
      }
    } catch (error) {
      console.error('Error seeding database: ', error);
    }
    
    // Start Server
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error: ', err);
  });
