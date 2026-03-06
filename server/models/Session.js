import mongoose from 'mongoose';

const sessionSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        problemStatement: {
            type: String,
            required: true,
        },
        aiSuggestions: {
            type: Array,
            default: [],
        },
        fullDetails: {
            type: mongoose.Schema.Types.Mixed,
            default: {},
        },
        status: {
            type: String,
            enum: ['unread', 'read', 'archived'],
            default: 'unread',
        },
    },
    {
        timestamps: true,
    }
);

const Session = mongoose.model('Session', sessionSchema);
export default Session;
