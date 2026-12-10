import { body } from "express-validator";

/* ---------------- Submit Contact Form ---------------- */

export const submitMessageValidation = [

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required."),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required.")
        .isEmail()
        .withMessage("Please enter a valid email."),

    body("phone")
        .optional()
        .trim(),

    body("subject")
        .trim()
        .notEmpty()
        .withMessage("Subject is required."),

    body("message")
        .trim()
        .notEmpty()
        .withMessage("Message is required."),

];

/* ---------------- Update Status ---------------- */

export const updateMessageStatusValidation = [

    body("status")
        .notEmpty()
        .withMessage("Status is required.")
        .isIn([
            "New",
            "Read",
            "Replied",
            "Closed",
        ])
        .withMessage("Invalid status."),

];