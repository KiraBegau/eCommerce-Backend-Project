import { Request, Response } from "express";
import Category from "../models/Category";

// GET /categories → alle Kategorien
export const getCategories = async (req: Request, res: Response) => {
  const categories = await Category.find().lean();
  res.json(categories);
};

// GET /categories/:id → Kategorie nach ID
export const getCategoryById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const category = await Category.findById(id).lean();
  if (!category) return res.status(404).json({ message: "Category not found" });
  res.json(category);
};

// POST /categories → neue Kategorie erstellen
export const createCategory = async (req: Request, res: Response) => {
  const { name } = req.body;
  const newCategory = await Category.create({ name });
  res.status(201).json(newCategory);
};

// PUT /categories/:id → Kategorie aktualisieren
export const updateCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name } = req.body;

  const updated = await Category.findByIdAndUpdate(id, { name }, { new: true });
  if (!updated) return res.status(404).json({ message: "Category not found" });
  res.json(updated);
};

// DELETE /categories/:id → Kategorie löschen
export const deleteCategory = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await Category.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "Category not found" });
  res.json({ message: "Category deleted", deleted });
};
