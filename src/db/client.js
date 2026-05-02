const mongoose = require('mongoose');

async function connectDB() {
  try {
    const uri = process.env.DATABASE_URL;
    if (!uri) throw new Error("DATABASE_URL is not defined in .env");
    
    await mongoose.connect(uri);
    console.log("✅ MongoDB Atlas Connected!");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
}

module.exports = { connectDB };
