import mongoose from "mongoose";
import { env } from "../../config/index.js";
export const connectDB = async () => {
  
    await mongoose.connect(env.mongoUrl).then(() => {       
    console.log("MongoDB connected successfully");
  }).catch ((error) => {
    console.log("MongoDB connection error:", error);
  })
}

