import mongoose from "mongoose";

const { Schema } = mongoose;

const sharedContentSchema = new Schema(
    {
        badge: {
            type: String,
            default: "",
            trim: true,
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

export const sharedSectionSchema = new Schema(
    {
        sectionType: {
            type: String,
            enum: ["donate", "cta"],
            required: true,
        },

        pages: [
            {
                type: String,
                enum: [
                    "home",
                    "about",
                    "services",
                    "events",
                    "gallery",
                    "transparency",
                    "volunteer",
                    "contact",
                ],
            },
        ],

        content: {
            type: sharedContentSchema,
            default: () => ({}),
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);