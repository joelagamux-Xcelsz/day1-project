import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();
const PORT = 7000;

// Health and test routes
app.get("/api/health", (req, res) => {
  res.json({ message: "Backend connected successfully 🚀" });
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working ✅" });
});

// Get all items
app.get("/api/items", async (req, res) => {
  const items = await prisma.item.findMany();
  res.json({ items });
});

// Add new item
app.post("/api/items", async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });

  const newItem = await prisma.item.create({ data: { name } });
  res.status(201).json(newItem);
});

// Delete item
app.delete("/api/items/:id", async (req, res) => {
  const { id } = req.params;
  const deleted = await prisma.item.delete({ where: { id: Number(id) } });
  res.json(deleted);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
