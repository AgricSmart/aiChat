import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    users: [{
        type: String,
        required: true,
    }],
    sender: {
        type: String,
        required: true,
    },
    receiver: {
        type: String,
        required: true,
    },
    user: {
        type: String,
        required: true,
    }
})

export default mongoose.model('aichat', chatSchema);