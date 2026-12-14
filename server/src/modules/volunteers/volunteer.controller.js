import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import VolunteerService from "./volunteer.service.js";

class VolunteerController {
  /**
   * Get Why Volunteer Section
   */
  getWhyVolunteerSection = asyncHandler(async (req, res) => {
    const data = await VolunteerService.getWhyVolunteerSection();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Why Volunteer section fetched successfully.",
        data
      )
    );
  });

  /**
   * Update Why Volunteer Section
   */
  updateWhyVolunteerSection = asyncHandler(async (req, res) => {
    const data = {
      ...req.body,
    };

    const section =
      await VolunteerService.updateWhyVolunteerSection(data);

    return res.status(200).json(
      new ApiResponse(
        200,
        "Why Volunteer section updated successfully.",
        section
      )
    );
  });

  deleteWhyVolunteerCard = asyncHandler(async (req, res) => {
  const { cardId } = req.params;

  const data =
    await VolunteerService.deleteWhyVolunteerCard(cardId);

  return res.status(200).json(
    new ApiResponse(
      200,
      "Card deleted successfully.",
      data
    )
  );
});

  getOurTeamSection = asyncHandler(async (req, res) => {
    const data = await VolunteerService.getOurTeamSection();

    return res.status(200).json(
      new ApiResponse(
        200,
        "Our Team section fetched successfully.",
        data
      )
    );
  });

  updateOurTeamSection = asyncHandler(async (req, res) => {
    const section = await VolunteerService.updateOurTeamSection(
      req.body
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Our Team section updated successfully.",
        section
      )
    );
  });

  addTeamMember = asyncHandler(async (req, res) => {
    const data = {
      ...req.body,
      image: req.file ? `/uploads/${req.file.filename}` : undefined,
    };

    const members = await VolunteerService.addTeamMember(data);

    return res.status(201).json(
      new ApiResponse(
        201,
        "Team member added successfully.",
        members
      )
    );
});

 updateTeamMember = asyncHandler(async (req, res) => {
    const { memberId } = req.params;

    const data = {
      ...req.body,
      image: req.file ? `/uploads/${req.file.filename}` : undefined,
    };

    const member = await VolunteerService.updateTeamMember(
      memberId,
      data
    );

    return res.status(200).json(
      new ApiResponse(
        200,
        "Team member updated successfully.",
        member
      )
    );
  });

  deleteTeamMember = asyncHandler(async (req, res) => {
    const { memberId } = req.params;

    const members = await VolunteerService.deleteTeamMember(memberId);

    return res.status(200).json(
      new ApiResponse(
        200,
        "Team member deleted successfully.",
        members
      )
    );
  });
}

export default new VolunteerController();