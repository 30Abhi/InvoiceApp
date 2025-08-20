
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error("MONGODB_URI not set in .env");

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var _mongooseCache: MongooseCache | undefined;
}

const globalRef = globalThis as unknown as { _mongooseCache?: MongooseCache };

if (!globalRef._mongooseCache) {
  globalRef._mongooseCache = { conn: null, promise: null };
}

export default async function dbConnect() {
  
  try {
        await mongoose.connect(MONGODB_URI||"");
        console.log("Connected to DB successfully");
    } catch (error) {
        console.log(error);
    }
}
