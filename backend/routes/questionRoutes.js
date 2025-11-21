const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const { protect } = require("../middleware/authMiddleware");

// GET /api/questions
router.get("/", async (req, res, next) => {
  try {
    const { q, tag } = req.query;
    let filter = { isDeleted: false };
    if (tag) filter.tags = tag;
    if (q) {
      const rx = new RegExp(q, "i");
      filter.$or = [{ title: rx }, { body: rx }, { tags: rx }];
    }
    const questions = await Question.find(filter)
      .populate("author", "name avatar")
      .sort({ createdAt: -1 })
      .limit(50);
    res.json({ questions });
  } catch (err) {
    next(err);
  }
});

// GET /api/questions/:id
router.get("/:id", async (req, res, next) => {
  try {
    const q = await Question.findById(req.params.id).populate(
      "author",
      "name avatar"
    );
    if (!q) return res.status(404).json({ message: "Not found" });
    res.json({ question: q });
  } catch (err) {
    next(err);
  }
});

// POST /api/questions
router.post("/", protect, async (req, res, next) => {
  try {
    const { title, body, tags = [] } = req.body;
    const question = await Question.create({
      title,
      body,
      tags,
      author: req.user.id,
    });
    res.status(201).json({ question });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/questions/:id (author or admin)
router.delete("/:id", protect, async (req, res, next) => {
  try {
    const q = await Question.findById(req.params.id);
    if (!q) return res.status(404).json({ message: "Not found" });
    const isAuthor = String(q.author) === String(req.user.id);
    const isAdmin = req.user.role === "admin";
    if (!isAuthor && !isAdmin) return res.status(403).json({ message: "Forbidden" });
    q.isDeleted = true;
    await q.save();
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
