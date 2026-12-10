import { body } from "express-validator";

/* ---------------- Update Header ---------------- */

export const updateContactHeaderValidation = [

    body("badge")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Badge is required."),

    body("title")
        .notEmpty()
        .withMessage("Title is required.")
        .trim(),

    body("description")
        .optional()
        .trim(),

];

/* ---------------- Add Contact Card ---------------- */

export const addContactCardValidation = [

    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required."),

    body("value")
        .trim()
        .notEmpty()
        .withMessage("Value is required."),

    body("subValue")
        .optional()
        .trim(),

    body("order")
        .optional()
        .isInt({ min: 1 }),

    body("isActive")
        .optional()
        .isBoolean(),

];

/* ---------------- Update Contact Card ---------------- */

export const updateContactCardValidation = [

    body("title")
        .optional()
        .trim(),

    body("value")
        .optional()
        .trim(),

    body("subValue")
        .optional()
        .trim(),

    body("order")
        .optional()
        .isInt({ min: 1 }),

    body("isActive")
        .optional()
        .isBoolean(),

];

/* ---------------- Update Contact Form ---------------- */

export const updateContactFormValidation = [

    body("badge")
        .optional()
        .trim(),

    body("title")
        .notEmpty()
        .withMessage("Title is required.")
        .trim(),

    body("description")
        .optional()
        .trim(),

    body("buttonText")
        .notEmpty()
        .withMessage("Button text is required.")
        .trim(),

    body("recipientEmail")
        .isEmail()
        .withMessage("Valid email is required."),

    body("successMessage")
        .optional()
        .trim(),

    body("isActive")
        .optional()
        .isBoolean(),

];