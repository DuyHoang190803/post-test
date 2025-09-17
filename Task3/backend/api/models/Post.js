import mongoose from 'mongoose';

const { Schema, model } = mongoose;

const postSchema = new Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    body: {
        type: String,
        required: [true, 'Body is required'],
        trim: true,
        maxlength: [2000, 'Body cannot exceed 2000 characters']
    },
    userId: {
        type: Number,
        required: [true, 'User ID is required'],
        min: [1, 'User ID must be positive']
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Index for better query performance
postSchema.index({ userId: 1, createdAt: -1 });
postSchema.index({ title: 'text', body: 'text' });
postSchema.index({ published: 1 });

export default model('Post', postSchema);