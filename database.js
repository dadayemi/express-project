import mongoose from "mongoose";

import dotenv from "dotenv";


dotenv.config();






const MONGODB_CONNECTION_URL = process.env.MONGODB_CONNECTION_URL ?? "mongodb://";
console.log("MONGODB_CONNECTION_URL:", MONGODB_CONNECTION_URL);
export async function main() {
    await mongoose.connect(MONGODB_CONNECTION_URL);
    console.log("Database connection successful");
}



