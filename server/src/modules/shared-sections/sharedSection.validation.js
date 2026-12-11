import { body, param } from "express-validator";

const SECTION_TYPES = ["donate", "cta"];

const SHARED_SECTION_PAGES = [
    "home",
    "about",
    "services",
    "events",
    "gallery",
    "transparency",
    "volunteer",
    "contact",
];

export const createSharedSectionValidation = [
    body("sectionType")
        .notEmpty()
        .withMessage("Section type is required.")
        .isIn(SECTION_TYPES)
        .withMessage("Invalid section type."),


    body("pages")
        .isArray({ min: 1 })
        .withMessage("At least one page must be selected."),

    body("pages.*")
        .isIn(SHARED_SECTION_PAGES)
        .withMessage("Invalid page selected."),

    body("content.badge")
        .optional()
        .trim(),

    body("content.title")
        .trim()
        .notEmpty()
        .withMessage("Title is required."),

    body("content.description")
        .optional()
        .trim(),

    body("isActive")
        .optional()
        .isBoolean()
        .withMessage("Active status must be true or false."),
];

export const updateSharedSectionValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid section id."),

    body("sectionType")
        .optional()
        .isIn(SECTION_TYPES)
        .withMessage("Invalid section type."),

    body("pages")
        .optional()
        .isArray({ min: 1 })
        .withMessage("At least one page must be selected."),

    body("pages.*")
        .optional()
        .isIn(SHARED_SECTION_PAGES)
        .withMessage("Invalid page selected."),

    body("content.badge")
        .optional()
        .trim(),

    body("content.title")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Title cannot be empty."),

    body("content.description")
        .optional()
        .trim(),

    body("isActive")
        .optional()
        .isBoolean()
        .withMessage("Active status must be true or false."),
];

export const sharedSectionIdValidation = [
    param("id")
        .isMongoId()
        .withMessage("Invalid section id."),
];

export const getSharedSectionByPageValidation = [
    param("page")
        .isIn(SHARED_SECTION_PAGES)
        .withMessage("Invalid page."),

    param("type")
        .isIn(SECTION_TYPES)
        .withMessage("Invalid section type."),
];