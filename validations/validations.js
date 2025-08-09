import { body } from "express-validator"

export const validateLogin = [
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({min:6}).withMessage("Password must be at least 6 characters long")
]


export const validateRegister = [
    body("userName").notEmpty().withMessage("Username is required"),
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
]


export const validateUser = [
    body("userName").notEmpty().withMessage("Username is required"),
    body("email").isEmail().withMessage("Invalid email format"),
    body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
    body("age").optional().isInt({ min: 0 }).withMessage("Age must be a positive integer"),
    body("phoneNumber").optional().isMobilePhone("any").withMessage("Invalid phone number format"),
    body("isActive").optional().isBoolean().withMessage("isActive must be a boolean"),
]