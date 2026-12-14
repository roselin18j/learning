import { Router } from "express";

import { homeRoutes } from "../../modules/home/index.js";
import { serviceRoutes } from "../../modules/services/index.js";
import galleryRoutes from "../../modules/gallery/index.js";
import { eventRoutes } from "../../modules/events/index.js";
import contactRoutes from "../../modules/contact/contact.routes.js";
import contactMessageRoutes from "../../modules/contact-message/contactMessage.routes.js";
import sharedSectionRoutes from "../../modules/shared-sections/sharedSection.routes.js";
import { volunteerRoutes } from "../../modules/volunteers/index.js";

const router = Router();

router.use("/home", homeRoutes);
router.use("/service", serviceRoutes);
router.use("/gallery", galleryRoutes);
router.use("/event", eventRoutes);
router.use("/contact", contactRoutes);
router.use("/contact-message", contactMessageRoutes);
router.use("/shared-sections", sharedSectionRoutes);
router.use("/volunteer", volunteerRoutes);

export default router;