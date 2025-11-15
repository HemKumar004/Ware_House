import express, { json } from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectMongo } from "./db/mongo.js";
import authRouter from "./routes/auth.js";
import itemRoutes from "./routes/item.js";
import dashboardRoutes from "./routes/dashboard.js";
import suggestionRoutes from "./routes/suggestions.js";
import { authMiddleware } from "./middleware/authMiddleware.js";
import lruService from "./utils/lru.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(json());

app.use("/auth", authRouter);
app.use("/items", itemRoutes);
app.use("/dashboard", dashboardRoutes);
app.use("/suggestions", suggestionRoutes);

app.get("/items", authMiddleware, (req, res) => {
    res.json({ message: "Protected Data", user: req.user });
});

async function startServer() {
    await connectMongo();
    await lruService.init();
    app.listen(5000, () => console.log("🚀 Server running on port 5000"));
}

startServer();
