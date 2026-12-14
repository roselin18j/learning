import { body, param } from "express-validator";

export const updateWhyVolunteerValidation = [
  body("badge")
    .trim()
    .notEmpty()
    .withMessage("Badge is required.")
    .isLength({ max: 100 })
    .withMessage("Badge cannot exceed 100 characters."),

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required.")
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters."),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required.")
    .isLength({ max: 1500 })
    .withMessage("Description cannot exceed 1500 characters."),

  body("cards")
    .customSanitizer((value) => {
      if (typeof value === "string") {
        return JSON.parse(value);
      }
      return value;
    })
    .isArray({ min: 1, max: 4 })
    .withMessage("Minimum 1 and maximum 4 cards are allowed."),

  body("cards.*.title")
    .trim()
    .notEmpty()
    .withMessage("Card title is required.")
    .isLength({ max: 100 })
    .withMessage("Card title cannot exceed 100 characters."),

  body("cards.*.description")
    .trim()
    .notEmpty()
    .withMessage("Card description is required.")
    .isLength({ max: 250 })
    .withMessage("Card description cannot exceed 250 characters."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("Status must be true or false."),
];

export const deleteWhyVolunteerCardValidation = [
  param("cardId")
    .isMongoId()
    .withMessage("Invalid card id."),
];

export const updateOurTeamValidation = [
  body("badge")
    .trim()
    .notEmpty()
    .withMessage("Badge is required.")
    .isLength({ max: 100 })
    .withMessage("Badge cannot exceed 100 characters."),

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required.")
    .isLength({ max: 200 })
    .withMessage("Title cannot exceed 200 characters."),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required.")
    .isLength({ max: 1000 })
    .withMessage("Description cannot exceed 1000 characters."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("Status must be true or false."),
];

/**
 * Add Team Member
 */
export const addTeamMemberValidation = [
  body("image")
    .trim()
    .notEmpty()
    .withMessage("Image is required."),

  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required.")
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters."),

  body("designation")
    .trim()
    .notEmpty()
    .withMessage("Designation is required.")
    .isLength({ max: 100 })
    .withMessage("Designation cannot exceed 100 characters."),
];

/**
 * Update Team Member
 */
export const updateTeamMemberValidation = [
  param("memberId")
    .isMongoId()
    .withMessage("Invalid member id."),

  body("image")
    .optional()
    .trim(),

  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Name cannot be empty.")
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters."),

  body("designation")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Designation cannot be empty.")
    .isLength({ max: 100 })
    .withMessage("Designation cannot exceed 100 characters."),
];

/**
 * Delete Team Member
 */
export const deleteTeamMemberValidation = [
  param("memberId")
    .isMongoId()
    .withMessage("Invalid member id."),
];