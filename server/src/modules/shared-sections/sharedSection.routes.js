import { Router } from "express";

import SharedSectionController from "./sharedSection.controller.js";

import {
    createSharedSectionValidation,
    updateSharedSectionValidation,
    sharedSectionIdValidation,
    getSharedSectionByPageValidation,
} from "./sharedSection.validation.js";

import validationMiddleware from "../../middleware/validation.middleware.js";

const router = Router();

/**
 * Create Shared Section
 */
router.post(
    "/",
    createSharedSectionValidation,
    validationMiddleware,
    SharedSectionController.createSharedSection
);

/**
 * Get All Shared Sections
 */
router.get(
    "/",
    SharedSectionController.getAllSharedSections
);

/**
 * Get Shared Section By Page
 */
router.get(
    "/page/:page/:type",
    getSharedSectionByPageValidation,
    validationMiddleware,
    SharedSectionController.getSharedSectionByPage
);

/**
 * Get Shared Section By Id
 */
router.get(
    "/:id",
    sharedSectionIdValidation,
    validationMiddleware,
    SharedSectionController.getSharedSectionById
);

/**
 * Update Shared Section
 */
router.put(
    "/:id",
    updateSharedSectionValidation,
    validationMiddleware,
    SharedSectionController.updateSharedSection
);

/**
 * Delete Shared Section
 */
router.delete(
    "/:id",
    sharedSectionIdValidation,
    validationMiddleware,
    SharedSectionController.deleteSharedSection
);

export default router;