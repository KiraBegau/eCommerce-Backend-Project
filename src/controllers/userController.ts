import { Request, Response } from "express";
import User, { IUser } from "../models/User";

// GET /users → alle Nutzer anzeigen
export const getUsers = async (req: Request, res: Response) => {
  const users: IUser[] = await User.find().select("-password");
  res.json(users);
};

// POST /users → neuen Nutzer anlegen
export const createUser = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const existing: IUser | null = await User.findOne({ email });
  if (existing)
    return res.status(409).json({ message: "Email already in use" });

  const user: IUser = new User({ name, email, password });
  await user.save();

  res.status(201).json({
    id: user._id,
    name: user.name,
    email: user.email,
  });
};

// GET /users/:id → Nutzer nach ID
export const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = await User.findById(id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

// PUT /users/:id → Nutzer aktualisieren
export const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, email, password } = req.body;

  const updated = await User.findByIdAndUpdate(
    id,
    { name, email, password },
    { new: true }
  ).select("-password");

  if (!updated) return res.status(404).json({ message: "User not found" });
  res.json(updated);
};

// DELETE /users/:id → Nutzer löschen
export const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await User.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User deleted", deleted });
};
