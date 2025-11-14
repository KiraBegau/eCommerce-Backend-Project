import { z } from "zod";

export const createOrderSchema = z.object({
  userId: z.string().length(24, "Invalid userId"),
  items: z
    .array(
      z.object({
        productId: z.string().length(24, "Invalid productId"),
        quantity: z.number().min(1, "Quantity must be at least 1"),
      })
    )
    .min(1, "Order must contain at least one item"),
});
