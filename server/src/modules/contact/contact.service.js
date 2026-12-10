import ContactPage from "./contact.model.js";
import ApiError from "../../utils/ApiError.js";

class ContactService {

    /**
     * Find Contact Page
     * If not found, create default document.
     */
async findContactPage() {

    let contactPage = await ContactPage.findOne();

    console.log("Found:", contactPage?._id);

    if (!contactPage) {

        console.log("Creating new ContactPage...");

        contactPage = await ContactPage.create({
            contactSection: {
                information: {
                    header: {
                        badge: "CONTACT INFORMATION",
                        title: "We'd Love To Hear From You",
                        description:
                            "Whether you have a question, need assistance, want to volunteer or partner with us, our team is always ready to help.",
                    },
                    cards: [],
                },
                form: {
                    badge: "CONTACT FORM",
                    title: "Send Us A Message",
                    description:
                        "We'd love to hear from you.",
                    buttonText: "Send Message",
                    recipientEmail: "info@example.com",
                    successMessage: "Message sent successfully.",
                    isActive: true,
                },
            },
        });

        console.log("Created:", contactPage._id);
    }

    return contactPage;
}
    /**
     * Get Contact Page
     */
    async getContactPage() {

        return await this.findContactPage();

    }

    /**
     * Create Contact Page
     */
    async createContactPage() {

        const exists = await ContactPage.findOne();

        if (exists) {
            throw new ApiError(
                400,
                "Contact page already exists."
            );
        }

        return await this.findContactPage();

    }

    /**
     * Update Contact Header
     */
    async updateContactHeader(data) {

        const contactPage =
            await this.findContactPage();

        const header =
            contactPage.contactSection.information.header;

        header.badge =
            data.badge ?? header.badge;

        header.title =
            data.title ?? header.title;

        header.description =
            data.description ?? header.description;

        await contactPage.save();

        return header;

    }

    /**
     * Add Contact Card
     */
async addContactCard(data) {

    const contactPage =
        await this.findContactPage();

    const cards =
        contactPage.contactSection.information.cards;

    if (cards.length >= 4) {
        throw new ApiError(
            400,
            "Maximum 4 contact cards are allowed."
        );
    }

    cards.push(data);

    await contactPage.save();

    return contactPage;

}
    /**
     * Update Contact Card
     */
async updateContactCard(cardId, data) {

    const contactPage = await this.findContactPage();

    console.log("URL Card ID:", cardId);

    console.log(
        "All Cards:",
        contactPage.contactSection.information.cards.map((card) => ({
            id: card._id,
            title: card.title,
        }))
    );

    const card = contactPage.contactSection.information.cards.find(
        (item) => item._id && item._id.toString() === cardId
    );

    if (!card) {
        throw new ApiError(
            404,
            "Contact card not found."
        );
    }

    card.title = data.title ?? card.title;
    card.value = data.value ?? card.value;
    card.subValue = data.subValue ?? card.subValue;
    card.order = data.order ?? card.order;

    if (data.isActive !== undefined) {
        card.isActive = data.isActive;
    }

    await contactPage.save();

    return card;
}

    /**
     * Delete Contact Card
     */
    async deleteContactCard(cardId) {

        const contactPage =
            await this.findContactPage();

        const card =
            contactPage.contactSection.information.cards.id(cardId);

        if (!card) {
            throw new ApiError(
                404,
                "Contact card not found."
            );
        }

        card.deleteOne();

        await contactPage.save();

        return {
            message: "Contact card deleted successfully.",
        };

    }

    /**
     * Update Contact Form
     */
    async updateContactForm(data) {

        const contactPage =
            await this.findContactPage();

        const form =
            contactPage.contactSection.form;

        form.badge =
            data.badge ?? form.badge;

        form.title =
            data.title ?? form.title;

        form.description =
            data.description ?? form.description;

        form.buttonText =
            data.buttonText ?? form.buttonText;

        form.recipientEmail =
            data.recipientEmail ?? form.recipientEmail;

        form.successMessage =
            data.successMessage ?? form.successMessage;

        if (data.isActive !== undefined) {
            form.isActive =
                data.isActive === true ||
                data.isActive === "true";
        }

        await contactPage.save();

        return form;

    }

}

export default new ContactService();