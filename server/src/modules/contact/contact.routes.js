import express from "express";

import ContactController from "./contact.controller.js";

import validationMiddleware from "../../middleware/validation.middleware.js";

import {

    updateContactHeaderValidation,

    addContactCardValidation,

    updateContactCardValidation,

    updateContactFormValidation,

} from "./contact.validation.js";

const router = express.Router();

/* Page */

router.get(
    "/",
    ContactController.getContactPage
);

/* Header */

router.put(
    "/header",
    updateContactHeaderValidation,
    validationMiddleware,
    ContactController.updateContactHeader
);

/* Cards */

router.post(
    "/card",
    addContactCardValidation,
    validationMiddleware,
    ContactController.addContactCard
);

router.put(
    "/card/:cardId",
    updateContactCardValidation,
    validationMiddleware,
    ContactController.updateContactCard
);

router.delete(
    "/card/:cardId",
    ContactController.deleteContactCard
);

/* Form */

router.put(
    "/form",
    updateContactFormValidation,
    validationMiddleware,
    ContactController.updateContactForm
);

export default router;