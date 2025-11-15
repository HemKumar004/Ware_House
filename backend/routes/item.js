import express from "express";
import Item from "../models/Item.js";
import lruService from "../utils/lru.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });
        res.json(items);
    } catch {
        res.status(500).json({ error: "Failed to fetch items" });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const item = await Item.findOne({ itemId: req.params.id });
        if (!item) return res.status(404).json({ error: "Not found" });

        const evicted = await lruService.use(item.itemId);
        item.lastAccessedAt = Date.now();
        await item.save();

        res.json({ item, evicted });
    } catch {
        res.status(500).json({ error: "Failed to fetch item" });
    }
});

router.post("/", async (req, res) => {
    try {
        const newItem = new Item(req.body);
        await newItem.save();
        res.json({ message: "Item created successfully", item: newItem });
    } catch {
        res.status(500).json({ error: "Failed to create item" });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const updated = await Item.findOneAndUpdate(
            { itemId: req.params.id },
            req.body,
            { new: true }
        );

        if (!updated) return res.status(404).json({ error: "Item not found" });

        updated.lastAccessedAt = Date.now();
        await updated.save();

        if (typeof updated.quantity === "number" && updated.quantity <= 0) {
            const evicted = await lruService.use(updated.itemId);
            return res.json({ message: "Item updated and moved to LRU", item: updated, evicted });
        }

        res.json({ message: "Item updated successfully", item: updated });
    } catch {
        res.status(500).json({ error: "Failed to update item" });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const deleted = await Item.findOneAndDelete({ itemId: req.params.id });
        if (!deleted) return res.status(404).json({ error: "Item not found" });

        res.json({ message: "Item deleted successfully" });
    } catch {
        res.status(500).json({ error: "Failed to delete item" });
    }
});

export default router;
