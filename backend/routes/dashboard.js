import express from "express";
import Item from "../models/Item.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const items = await Item.find();

        const totalItems = items.length;

        const totalCategories = new Set(items.map(i => i.category)).size;

        const lowStockCount = items.filter(i => i.quantity <= 5).length;

        const recentRestocks = [...items]
            .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
            .slice(0, 5);

        const lruSuggestions = [...items]
            .sort((a, b) => new Date(a.lastAccessedAt) - new Date(b.lastAccessedAt))
            .slice(0, 5);

        res.json({
            totalItems,
            totalCategories,
            lowStockCount,
            recentRestocks,
            lruSuggestions
        });

    } catch (error) {
        res.status(500).json({ error: "Failed to load dashboard data" });
    }
});

export default router;
