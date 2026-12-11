import mongoose from "mongoose";
import { sharedSectionSchema } from "./sharedSection.schema.js";

const SharedSection = mongoose.model(
    "SharedSection",
    sharedSectionSchema
);

export default SharedSection;