import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ContactService from "./contact.service.js";

class ContactController {

    /**
     * Get Contact Page
     */
    getContactPage = asyncHandler(async (req, res) => {

        const contactPage =
            await ContactService.getContactPage();

        return res.status(200).json(
            new ApiResponse(
                200,
                "Contact page fetched successfully.",
                contactPage
            )
        );

    });

    /**
     * Update Contact Header
     */
    updateContactHeader = asyncHandler(async (req, res) => {

        const header =
            await ContactService.updateContactHeader(req.body);

        return res.status(200).json(
            new ApiResponse(
                200,
                "Contact header updated successfully.",
                header
            )
        );

    });

    /**
     * Add Contact Card
     */
    addContactCard = asyncHandler(async (req, res) => {

        const contactPage =
            await ContactService.addContactCard(req.body);

        return res.status(201).json(
            new ApiResponse(
                201,
                "Contact card added successfully.",
                contactPage
            )
        );

    });

    /**
     * Update Contact Card
     */
    updateContactCard = asyncHandler(async (req, res) => {

        const { cardId } = req.params;

        const card =
            await ContactService.updateContactCard(
                cardId,
                req.body
            );

        return res.status(200).json(
            new ApiResponse(
                200,
                "Contact card updated successfully.",
                card
            )
        );

    });

    /**
     * Delete Contact Card
     */
    deleteContactCard = asyncHandler(async (req, res) => {

        const { cardId } = req.params;

        const result =
            await ContactService.deleteContactCard(cardId);

        return res.status(200).json(
            new ApiResponse(
                200,
                result.message
            )
        );

    });

    /**
     * Update Contact Form
     */
    updateContactForm = asyncHandler(async (req, res) => {

        const form =
            await ContactService.updateContactForm(req.body);

        return res.status(200).json(
            new ApiResponse(
                200,
                "Contact form updated successfully.",
                form
            )
        );

    });

}

export default new ContactController();