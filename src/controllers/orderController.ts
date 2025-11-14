import { Request, Response } from "express";
import Order from "../models/Order";
import Product from "../models/Product";

export const createOrder = async (req: Request, res: Response) => {
  const { userId, items } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Order must contain items" });
  }

  let total = 0;

  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (!product) {
      return res.status(404).json({
        message: `Product ${item.productId} not found`,
      });
    }

    total += product.price * item.quantity;
  }

  const order = await Order.create({
    userId,
    items,
    totalPrice: total,
  });

  res.status(201).json(order);
};

export const getOrders = async (req: Request, res: Response) => {
  const orders = await Order.find().populate("userId", "name email");
  res.json(orders);
};

export const getOrderById = async (req: Request, res: Response) => {
  const order = await Order.findById(req.params.id).populate(
    "userId",
    "name email"
  );

  if (!order) return res.status(404).json({ message: "Order not found" });

  res.json(order);
};

export const deleteOrder = async (req: Request, res: Response) => {
  const deleted = await Order.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Order not found" });

  res.json({ message: "Order deleted" });
};
