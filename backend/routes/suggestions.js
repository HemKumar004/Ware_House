import express from "express";
import Item from "../models/item.js";
import lruService from "../utils/lru.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const items = await lruService.getItems();

        res.json({
            count: items.length,
            items
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
