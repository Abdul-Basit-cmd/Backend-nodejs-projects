const mongoose = require('mongoose');

async function connectDB() {
  
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Database connected Succesfully');
    
  } catch (error) {
    console.log('Database connection error', error);
  }
}


module.exports = connectDB;