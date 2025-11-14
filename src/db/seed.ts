import dotenv from "dotenv";
import { connectDB } from "./index";
import User from "../models/User";

dotenv.config();

const seedUsers = async () => {
  await connectDB();

  const users = [
    { name: "Alice", email: "alice@example.com", password: "123456" },
    { name: "Bob", email: "bob@example.com", password: "abcdef" },
  ];

  await User.insertMany(users);
  console.log("✅ Users seeded!");
  process.exit(0);
};

seedUsers();
