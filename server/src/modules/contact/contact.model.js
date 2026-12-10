import mongoose from "mongoose";
import { contactSectionSchema } from "./contact.schema.js";

const { Schema, model } = mongoose;

const contactPageSchema = new Schema(
  {
    contactSection: {
      type: contactSectionSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  }
);

const ContactPage = model("ContactPage", contactPageSchema);

export default ContactPage;