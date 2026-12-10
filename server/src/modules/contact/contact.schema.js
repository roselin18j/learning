import mongoose from "mongoose";

const { Schema } = mongoose;

/* ---------------- Contact Header ---------------- */

const contactHeaderSchema = new Schema(
  {
    badge: {
      type: String,
      default: "CONTACT INFORMATION",
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { _id: false }
);

/* ---------------- Contact Card ---------------- */

const contactCardSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },

    value: {
        type: String,
        required: true,
        trim: true,
    },

    subValue: {
        type: String,
        default: "",
        trim: true,
    },

    order: {
        type: Number,
        default: 1,
    },

    isActive: {
        type: Boolean,
        default: true,
    },
});

/* ---------------- Contact Information Section ---------------- */

export const contactInformationSchema = new Schema(
  {
    header: {
      type: contactHeaderSchema,
      default: () => ({}),
    },

    cards: {
      type: [contactCardSchema],
      default: [],
    },
  },
  { _id: false }
);

/* ---------------- Contact Form Section ---------------- */

export const contactFormSchema = new Schema(
  {
    badge: {
      type: String,
      default: "CONTACT FORM",
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    buttonText: {
      type: String,
      default: "Send Message",
    },

    recipientEmail: {
      type: String,
      required: true,
    },

    successMessage: {
      type: String,
      default: "Message sent successfully.",
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { _id: false }
);

/* ---------------- Contact Page ---------------- */

export const contactSectionSchema = new Schema(
  {
    information: {
      type: contactInformationSchema,
      default: () => ({}),
    },

    form: {
      type: contactFormSchema,
      default: () => ({}),
    },
  },
  { _id: false }
);