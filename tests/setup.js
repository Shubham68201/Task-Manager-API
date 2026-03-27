import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

afterAll(async () => {
  await mongoose.connection.close();
});
