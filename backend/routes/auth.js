import jwt from "jsonwebtoken";
import express from "express";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  console.log("from backend : ", req.body);
  console.log("USERNAME env:", process.env.USERNAME_);
  console.log("PASSWORD env:", process.env.PASSWORD);

  if (
    username !== process.env.USERNAME_ ||
    password !== process.env.PASSWORD
  ) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign(
    { username: username },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

export default router;
