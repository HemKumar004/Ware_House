import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
    itemId: {
        type: String,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: false
    },
    category: {
        type: String,
        required: false
    },

    lastAccessedAt: {
        type: Date,
        default: Date.now
    },

    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

itemSchema.pre("save", function (next) {
    this.updatedAt = Date.now();
    next();
});

export default mongoose.models.Item || mongoose.model("Item", itemSchema);
