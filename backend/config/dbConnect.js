import dotenv from "dotenv";
import mongoose from "mongoose";
dotenv.config();

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  } catch (error) {
    console.log("DB connection error : ", error);
  }
}

export default connectDB;
