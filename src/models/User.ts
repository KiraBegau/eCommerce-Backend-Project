import { Schema, model, Document } from "mongoose";

// Interface für TypeScript
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

export default model<IUser>("User", userSchema);

/* Definiert wie ein User aussieht: Name, Email, Passwort.

timestamps: true → speichert automatisch createdAt & updatedAt.

MongoDB speichert jeden User als Dokument. */
