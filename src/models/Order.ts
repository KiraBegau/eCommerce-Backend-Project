import { Schema, model, Types } from "mongoose";

const orderItemSchema = new Schema(
  {
    productId: { type: Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true },

    items: { type: [orderItemSchema], required: true },

    totalPrice: { type: Number, required: true },
  },
  { timestamps: true }
);

export default model("Order", orderSchema);

/* Jede Bestellung gehört einem User (userId).

Enthält eine Liste von Produkten mit Menge.

Berechnet Gesamtpreis (total). */
