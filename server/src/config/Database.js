import mongoose from "mongoose";
import { DATABASE } from "./config";

const connectDB = async () => {
  try {
    await mongoose.connect(DATABASE, {
      autoIndex: true,
    });
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error(`❌ Database connection error: ${error.message}`);
  }
};

export default connectDB;
