import mongoose from "mongoose";
import config from "./config.js";


export default async function connectDB() {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log('mongodb connected successfully');
  } catch (error) {
    console.error('error connecting to mongodb', error);
    process.exit(1);
  }
}
