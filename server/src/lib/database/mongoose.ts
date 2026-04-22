import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let MONGODB_URI = process.env.MONGODB_URI!;
let connectionPromise: Promise<typeof mongoose> | null = null;
let mongoServer: MongoMemoryServer | null = null;

export async function connectToDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (connectionPromise) {
    await connectionPromise;
    return;
  }

  try {
    // Use in-memory server if URI is localhost or undefined
    if (!MONGODB_URI || MONGODB_URI.includes("localhost")) {
      if (!mongoServer) {
        mongoServer = await MongoMemoryServer.create();
        MONGODB_URI = mongoServer.getUri();
      }
    }

    if (!MONGODB_URI) {
      throw new Error("Please define the MONGODB_URI environment variable inside .env");
    }

    connectionPromise = mongoose.connect(MONGODB_URI);
    const connectionInstance = await connectionPromise;
    console.log(
      `\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`,
    );
  } catch (error) {
    connectionPromise = null;
    console.log("MONGODB connection FAILED ", error);
    throw error;
  }
}
