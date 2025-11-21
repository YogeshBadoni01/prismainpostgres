import { Response } from "express";

export const handleValidationError = (error: any, res: Response): void => {
  res.status(400).json({
    status: false,
    message: error.details.map((d: any) => d.message).join(", "),
    data: [],
  });
};
