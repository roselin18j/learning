import SharedSectionService from "./sharedSection.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

class SharedSectionController {

    /**
     * Create Shared Section
     */
    createSharedSection = asyncHandler(async (req, res) => {

        const section = await SharedSectionService.createSharedSection(
            req.body
        );

        return res.status(201).json(
            new ApiResponse(
                201,
                "Shared section created successfully.",
                section
            )
        );

    });

    /**
     * Get All Shared Sections
     */
    getAllSharedSections = asyncHandler(async (req, res) => {

        const sections =
            await SharedSectionService.getAllSharedSections();

        return res.status(200).json(
            new ApiResponse(
                200,
                "Shared sections fetched successfully.",
                sections
            )
        );

    });

    /**
     * Get Shared Section By Id
     */
    getSharedSectionById = asyncHandler(async (req, res) => {

        const section =
            await SharedSectionService.getSharedSectionById(
                req.params.id
            );

        return res.status(200).json(
            new ApiResponse(
                200,
                "Shared section fetched successfully.",
                section
            )
        );

    });

    /**
     * Get Shared Section By Page
     */
    getSharedSectionByPage = asyncHandler(async (req, res) => {

        const { page, type } = req.params;

        const section =
            await SharedSectionService.getSharedSectionByPage(
                page,
                type
            );

        return res.status(200).json(
            new ApiResponse(
                200,
                "Shared section fetched successfully.",
                section
            )
        );

    });

    /**
     * Update Shared Section
     */
    updateSharedSection = asyncHandler(async (req, res) => {

        const section =
            await SharedSectionService.updateSharedSection(
                req.params.id,
                req.body
            );

        return res.status(200).json(
            new ApiResponse(
                200,
                "Shared section updated successfully.",
                section
            )
        );

    });

    /**
     * Delete Shared Section
     */
    deleteSharedSection = asyncHandler(async (req, res) => {

        const result =
            await SharedSectionService.deleteSharedSection(
                req.params.id
            );

        return res.status(200).json(
            new ApiResponse(
                200,
                result.message
            )
        );

    });

}

export default new SharedSectionController();