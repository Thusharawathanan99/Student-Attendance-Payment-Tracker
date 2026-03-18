import mongoose from "mongoose";

export default async function connectDB() {
  let mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    mongoose.set("bufferCommands", false);
    console.warn("MONGO_URI not found. Database features will not work.");
    return;
  }

  // Accept assignment-style URIs like mongodb://localhost:27017 (no DB name)
  // by appending a default database.
  try {
    const parsed = new URL(mongoUri);
    if (!parsed.pathname || parsed.pathname === "/") {
      parsed.pathname = "/student_attendance_payment_tracker";
      mongoUri = parsed.toString();
    }
  } catch {
    // Keep as-is
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`MongoDB Connection Error: ${message}`);
  }
}
