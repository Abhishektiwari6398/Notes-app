import mongoose, { Schema } from "mongoose";


const noteSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true,
        default: ""
    },
    tags: [{ type: String }],

}, { timestamps: true });

export const note=mongoose.model('Note', noteSchema);