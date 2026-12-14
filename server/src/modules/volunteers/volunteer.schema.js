import { Schema } from "mongoose";

const whyVolunteerCardSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
  }
);

const whyVolunteerSchema = new Schema(
  {
    badge: {
      type: String,
      default: "WHY VOLUNTEER",
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    cards: {
      type: [whyVolunteerCardSchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ===========================
   Our Team
=========================== */

const teamMemberSchema = new Schema(
  {
    image: {
      type: String,
      required: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    designation: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const ourTeamSchema = new Schema(
  {
    badge: {
      type: String,
      default: "OUR TEAM",
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    members: {
      type: [teamMemberSchema],
      default: [],
      validate: {
        validator: (members) => members.length <= 8,
        message: "Maximum 8 team members are allowed.",
      },
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

export {
  whyVolunteerSchema,
  ourTeamSchema,
};