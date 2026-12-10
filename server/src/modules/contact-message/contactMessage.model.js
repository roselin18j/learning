import mongoose from "mongoose";
import { contactMessageSchema } from "./contactMessage.schema.js";

const ContactMessage = mongoose.model(
    "ContactMessage",
    contactMessageSchema
);

export default ContactMessage;