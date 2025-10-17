import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";

// Get directory of current file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env file from project root
dotenv.config({ path: resolve(__dirname, "../.env") });

import dbConnect from "../lib/dbConnect";
import Device from "../models/Device.js";
import { devices } from "../data/devices.js";

async function seedDevices() {
  try {
    // Connect to the database
    await dbConnect();
    console.log("Connected to MongoDB");

    // Clear existing devices (optional)
    console.log("Deleting existing devices...");
    await Device.deleteMany({});

    // Insert devices from data file
    console.log("Inserting device data...");
    const result = await Device.insertMany(devices);

    console.log(`Successfully added ${result.length} devices to the database`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

// Run the seed function
seedDevices();
