import mongoose from "mongoose";

export const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI!;
  try {
    const db = await mongoose.connect(MONGO_URI);
    console.log("✔️  Connected to MongoDB:", db.connection.name);
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    process.exit(1);
  }
};

/* Baut die Verbindung zu MongoDB auf.

Gibt Erfolg oder Fehler im Terminal aus.

Wenn Verbindung fehlschlägt → beendet das Programm. */
