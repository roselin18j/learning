import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";
import ContactMessageService from "./contactMessage.service.js";

class ContactMessageController {

    /**
     * Submit Contact Form
     */
    submitMessage = asyncHandler(async (req, res) => {

        const message =
            await ContactMessageService.createMessage(req.body);

        // TODO:
        // Send email to NGO
        // Send auto reply to client

        return res.status(201).json(
            new ApiResponse(
                201,
                "Your message has been submitted successfully.",
                message
            )
        );

    });

    /**
     * Get All Messages
     */
    getMessages = asyncHandler(async (req, res) => {

        const messages =
            await ContactMessageService.getMessages();

        return res.status(200).json(
            new ApiResponse(
                200,
                "Messages fetched successfully.",
                messages
            )
        );

    });

    /**
     * Get Single Message
     */
    getMessage = asyncHandler(async (req, res) => {

        const { messageId } = req.params;

        const message =
            await ContactMessageService.getMessage(messageId);

        return res.status(200).json(
            new ApiResponse(
                200,
                "Message fetched successfully.",
                message
            )
        );

    });

    /**
     * Update Message Status
     */
    updateStatus = asyncHandler(async (req, res) => {

        const { messageId } = req.params;
        const { status } = req.body;

        const message =
            await ContactMessageService.updateStatus(
                messageId,
                status
            );

        return res.status(200).json(
            new ApiResponse(
                200,
                "Status updated successfully.",
                message
            )
        );

    });

    /**
     * Delete Message
     */
    deleteMessage = asyncHandler(async (req, res) => {

        const { messageId } = req.params;

        const result =
            await ContactMessageService.deleteMessage(messageId);

        return res.status(200).json(
            new ApiResponse(
                200,
                result.message
            )
        );

    });

}

export default new ContactMessageController();