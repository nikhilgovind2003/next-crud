import { validationResult } from "express-validator";

export const validateMiddleware = (req, res, next) => {
  const error = validationResult(req);
  if (!error.isEmpty()) {
    console.log(error);
    return res.status(400).json({
      message: "Validation failed",
      errors: error.array(),
    });
  }
  next();
};
