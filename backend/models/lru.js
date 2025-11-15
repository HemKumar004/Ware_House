import mongoose from "mongoose";

const lruSchema = new mongoose.Schema({
    list: {
        type: [String],
        default: []
    },
    limit: {
        type: Number,
        default: 5
    }
});

export default mongoose.models.LRU || mongoose.model("LRU", lruSchema);

