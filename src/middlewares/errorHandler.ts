import { Request, Response, NextFunction } from "express";

// Zentrale Fehlerbehandlung für das gesamte Projekt
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err); // zum Debuggen
  const status = err.status || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
};
