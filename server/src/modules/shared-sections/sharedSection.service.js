import SharedSection from "./sharedSection.model.js";
import ApiError from "../../utils/ApiError.js";

class SharedSectionService {

    /**
     * Create Shared Section
     */
    async createSharedSection(data) {

        return await SharedSection.create(data);

    }

    /**
     * Get All Shared Sections
     */
    async getAllSharedSections() {

        return await SharedSection.find().sort({
            createdAt: -1,
        });

    }

    /**
     * Get Shared Section By Id
     */
    async getSharedSectionById(id) {

        const section = await SharedSection.findById(id);

        if (!section) {
            throw new ApiError(
                404,
                "Shared section not found."
            );
        }

        return section;

    }

    /**
     * Get Shared Section By Page
     */
    async getSharedSectionByPage(page, sectionType) {

        return await SharedSection.find({
            pages: page,
            sectionType,
            isActive: true,
        });

    }

    /**
     * Update Shared Section
     */
    async updateSharedSection(id, data) {

        const section = await SharedSection.findById(id);

        if (!section) {
            throw new ApiError(
                404,
                "Shared section not found."
            );
        }

        Object.assign(section, data);

        await section.save();

        return section;

    }

    /**
     * Delete Shared Section
     */
    async deleteSharedSection(id) {

        const section = await SharedSection.findById(id);

        if (!section) {
            throw new ApiError(
                404,
                "Shared section not found."
            );
        }

        await section.deleteOne();

        return {
            message: "Shared section deleted successfully.",
        };

    }

}

export default new SharedSectionService();