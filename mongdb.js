const mongoose = require('mongoose');

// ✅ Corrected and encoded connection string
const uri = "mongodb+srv://saisagardunna2004:Saisagar%40123@cluster0.ahlihqp.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

async function testConnection() {
  try {
    console.log("🔄 Connecting to MongoDB...");
    await mongoose.connect(uri);
    console.log("✅ MongoDB connection successful!");
    await mongoose.disconnect();
    console.log("🔌 Connection closed.");
  } catch (error) {
    console.error("❌ Connection error:", error.message || error);
  }
}

testConnection();
