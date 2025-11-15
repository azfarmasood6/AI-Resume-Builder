import mongoose from "mongoose";

const uri = process.env.DATABASE;

let isConnected = false;

async function db() {
  if (!uri) {
    throw new Error("Database URI not Found!");
  }

  if (isConnected) return mongoose.connection;

  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log("✅ Mongoose Connected Successfully");
    return mongoose.connection;
  } catch (error: unknown) {
    console.error("❌ Mongoose Connection Failed:", (error as Error).message);
    throw error;
  }
}

export default db;