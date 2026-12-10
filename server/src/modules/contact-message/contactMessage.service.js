import ContactMessage from "./contactMessage.model.js";
import ApiError from "../../utils/ApiError.js";

class ContactMessageService {

    /**
     * Submit Contact Form
     */
    async createMessage(data) {

        return await ContactMessage.create(data);

    }

    /**
     * Get All Messages
     */
    async getMessages() {

        return await ContactMessage.find({
            isDeleted: false,
        }).sort({
            createdAt: -1,
        });

    }

    /**
     * Get Single Message
     */
    async getMessage(messageId) {

        const message =
            await ContactMessage.findById(messageId);

        if (!message || message.isDeleted) {
            throw new ApiError(
                404,
                "Message not found."
            );
        }

        return message;

    }

    /**
     * Update Status
     */
    async updateStatus(messageId, status) {

        const message =
            await this.getMessage(messageId);

        message.status = status;

        if (status === "Replied") {
            message.repliedAt = new Date();
        }

        await message.save();

        return message;

    }

    /**
     * Delete Message
     */
    async deleteMessage(messageId) {

        const message =
            await this.getMessage(messageId);

        message.isDeleted = true;

        await message.save();

        return {
            message: "Contact message deleted successfully.",
        };

    }

}

export default new ContactMessageService();