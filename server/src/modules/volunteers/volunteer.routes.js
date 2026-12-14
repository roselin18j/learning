import { Router } from "express";
import VolunteerController from "./volunteer.controller.js";
import validationMiddleware from "../../middleware/validation.middleware.js";
import upload from "../../middleware/upload.middleware.js";
import {
  updateWhyVolunteerValidation,
  deleteWhyVolunteerCardValidation,
  updateOurTeamValidation,
  addTeamMemberValidation,
  updateTeamMemberValidation,
  deleteTeamMemberValidation,
} from "./volunteer.validation.js";

const router = Router();

// Why Volunteer Section
router.get(
  "/why-volunteer",
  VolunteerController.getWhyVolunteerSection
);

router.put(
  "/why-volunteer",
  updateWhyVolunteerValidation,
  validationMiddleware,
  VolunteerController.updateWhyVolunteerSection
);

router.delete(
  "/why-volunteer/cards/:cardId",
  deleteWhyVolunteerCardValidation,
  validationMiddleware,
  VolunteerController.deleteWhyVolunteerCard
);


router.get(
  "/our-team",
  VolunteerController.getOurTeamSection
);

router.put(
  "/our-team",
  updateOurTeamValidation,
  validationMiddleware,
  VolunteerController.updateOurTeamSection
);

router.post(
  "/our-team/member",
  upload.single("image"),
  addTeamMemberValidation,
  validationMiddleware,
  VolunteerController.addTeamMember
);

router.put(
  "/our-team/member/:memberId",
  upload.single("image"),
  updateTeamMemberValidation,
  validationMiddleware,
  VolunteerController.updateTeamMember
);

router.delete(
  "/our-team/member/:memberId",
  deleteTeamMemberValidation,
  validationMiddleware,
  VolunteerController.deleteTeamMember
);

export default router;