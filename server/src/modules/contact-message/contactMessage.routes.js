import express from "express";

import ContactMessageController from "./contactMessage.controller.js";

import validationMiddleware from "../../middleware/validation.middleware.js";

import {
    submitMessageValidation,
    updateMessageStatusValidation,
} from "./contactMessage.validation.js";

const router = express.Router();

/**
 * Public
 */
router.post(
    "/send",
    submitMessageValidation,
    validationMiddleware,
    ContactMessageController.submitMessage
);

/**
 * Admin
 */
router.get(
    "/",
    ContactMessageController.getMessages
);

router.get(
    "/:messageId",
    ContactMessageController.getMessage
);

router.put(
    "/:messageId/status",
    updateMessageStatusValidation,
    validationMiddleware,
    ContactMessageController.updateStatus
);

router.delete(
    "/:messageId",
    ContactMessageController.deleteMessage
);

export default router;