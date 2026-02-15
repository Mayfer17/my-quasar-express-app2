import { Router } from "express";
import { prisma } from "../prisma";

const router = Router();

// CREATE
router.post("/", async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: "กรุณาระบุ title" });
    }

    const task = await prisma.task.create({
      data: { title, description },
    });

    res.status(201).json({ data: task });
  } catch (err) {
    console.error("CREATE error:", err);
    res.status(500).json({ message: "สร้าง task ไม่ได้" });
  }
});

// READ ALL
router.get("/", async (_req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: "desc" },
    });

    res.json({ data: tasks });
  } catch (err) {
    console.error("READ error:", err);
    res.status(500).json({ message: "ดึง task ไม่ได้" });
  }
});

export default router;
