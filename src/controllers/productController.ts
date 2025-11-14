import { Request, Response } from "express";
import Product from "../models/Product";
import Category from "../models/Category";

// GET /products
export const getProducts = async (req: Request, res: Response) => {
  const { categoryId } = req.query;
  const filter = categoryId ? { categoryId } : {};
  const products = await Product.find(filter).lean();
  res.json(products);
};

// GET /products/:id
export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const product = await Product.findById(id).lean();
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
};

// POST /products
export const createProduct = async (req: Request, res: Response) => {
  const { name, description, price, categoryId } = req.body;

  const categoryExists = await Category.findById(categoryId);
  if (!categoryExists)
    return res.status(400).json({ message: "Category does not exist" });

  const newProduct = await Product.create({
    name,
    description,
    price,
    categoryId,
  });
  res.status(201).json(newProduct);
};

// PUT /products/:id
export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { name, description, price, categoryId } = req.body;

  if (categoryId) {
    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists)
      return res.status(400).json({ message: "Category does not exist" });
  }

  const updated = await Product.findByIdAndUpdate(
    id,
    { name, description, price, categoryId },
    { new: true }
  );

  if (!updated) return res.status(404).json({ message: "Product not found" });
  res.json(updated);
};

// DELETE /products/:id
export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = await Product.findByIdAndDelete(id);
  if (!deleted) return res.status(404).json({ message: "Product not found" });
  res.json({ message: "Product deleted", deleted });
};
