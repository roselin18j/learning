import mongoose from "mongoose";
import {
  whyVolunteerSchema,
  ourTeamSchema,
} from "./volunteer.schema.js";

const { Schema, model } = mongoose;

const volunteerSchema = new Schema(
  {
    whyVolunteer: {
      type: whyVolunteerSchema,
      default: () => ({}),
    },

    ourTeam: {
      type: ourTeamSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

const Volunteer = model("Volunteer", volunteerSchema);

export default Volunteer;