import Volunteer from "./volunteer.model.js";

class VolunteerService {
    /**
     * Find Volunteer Document
     */
    async findVolunteer() {
        let volunteer = await Volunteer.findOne();
        if (!volunteer) {
            volunteer = await Volunteer.create({
                whyVolunteer: {
                    badge: "WHY VOLUNTEER",
                    title: "Become a Volunteer",
                    description: "Join us and make a positive impact.",
                    cards: [],
                    isActive: true,
                },
            });
        }

        return volunteer;
    }

    /**
     * Get Why Volunteer Section
     */
    async getWhyVolunteerSection() {
        const volunteer = await this.findVolunteer();

        return volunteer.whyVolunteer;
    }

    /**
     * Update Why Volunteer Section
     */
    async updateWhyVolunteerSection(data) {
        const volunteer = await this.findVolunteer();

        if (!volunteer.whyVolunteer) {
            volunteer.whyVolunteer = {
                badge: "WHY VOLUNTEER",
                title: "",
                description: "",
                cards: [],
                isActive: true,
            };
        }

        volunteer.whyVolunteer.badge =
            data.badge ?? volunteer.whyVolunteer.badge;

        volunteer.whyVolunteer.title =
            data.title ?? volunteer.whyVolunteer.title;

        volunteer.whyVolunteer.description =
            data.description ?? volunteer.whyVolunteer.description;

        if (data.cards !== undefined) {
            volunteer.whyVolunteer.cards = data.cards.map((card) => ({
                title: card.title,
                description: card.description,
            }));
        }

        if (data.isActive !== undefined) {
            volunteer.whyVolunteer.isActive = data.isActive;
        }

        await volunteer.save();

        return volunteer.whyVolunteer;
    }

    /**
     * Delete Why Volunteer Card
     */
    async deleteWhyVolunteerCard(cardId) {
        const volunteer = await this.findVolunteer();

        if (!volunteer.whyVolunteer) {
            throw new Error("Why Volunteer section not found.");
        }

        volunteer.whyVolunteer.cards =
            volunteer.whyVolunteer.cards.filter(
                (card) => card._id.toString() !== cardId
            );

        await volunteer.save();

        return volunteer.whyVolunteer;
    }


    async getOurTeamSection() {
        const volunteer = await this.findVolunteer();

        return volunteer.ourTeam;
    }

    async updateOurTeamSection(data) {
        const volunteer = await this.findVolunteer();

        volunteer.ourTeam.badge =
            data.badge ?? volunteer.ourTeam.badge;

        volunteer.ourTeam.title =
            data.title ?? volunteer.ourTeam.title;

        volunteer.ourTeam.description =
            data.description ?? volunteer.ourTeam.description;

        if (data.isActive !== undefined) {
            volunteer.ourTeam.isActive = data.isActive;
        }

        await volunteer.save();

        return volunteer.ourTeam;
    }

    async addTeamMember(data) {
        const volunteer = await this.findVolunteer();

        volunteer.ourTeam.members.push({
            image: data.image,
            name: data.name,
            designation: data.designation,
        });

        await volunteer.save();

        return volunteer.ourTeam.members;
    }

    async updateTeamMember(memberId, data) {
        const volunteer = await this.findVolunteer();

        const member = volunteer.ourTeam.members.id(memberId);

        if (!member) {
            throw new Error("Team member not found.");
        }

        if (data.image) {
            member.image = data.image;
        }

        member.name = data.name ?? member.name;
        member.designation =
            data.designation ?? member.designation;

        await volunteer.save();

        return member;
    }

    async deleteTeamMember(memberId) {
        const volunteer = await this.findVolunteer();

        const member = volunteer.ourTeam.members.id(memberId);

        if (!member) {
            throw new Error("Team member not found.");
        }

        member.deleteOne();

        await volunteer.save();

        return volunteer.ourTeam.members;
    }
}

export default new VolunteerService();