const Question = require("../models/Question");
const Answer = require("../models/Answer");

exports.voteQuestion = async (req, res, next) => {
  try {
    const { type } = req.body; // 'up' or 'down'
    const q = await Question.findById(req.params.id);
    if (!q) return res.status(404).json({ message: "Not found" });
    const userId = req.user.id;
    q.upvotes = q.upvotes.filter((u) => String(u) !== String(userId));
    q.downvotes = q.downvotes.filter((u) => String(u) !== String(userId));
    if (type === "up") q.upvotes.push(userId);
    if (type === "down") q.downvotes.push(userId);
    await q.save();
    res.json({
      ok: true,
      upvotes: q.upvotes.length,
      downvotes: q.downvotes.length,
    });
  } catch (err) {
    next(err);
  }
};

exports.voteAnswer = async (req, res, next) => {
  try {
    const { type } = req.body;
    const a = await Answer.findById(req.params.id);
    if (!a) return res.status(404).json({ message: "Not found" });
    const userId = req.user.id;
    a.upvotes = a.upvotes.filter((u) => String(u) !== String(userId));
    a.downvotes = a.downvotes.filter((u) => String(u) !== String(userId));
    if (type === "up") a.upvotes.push(userId);
    if (type === "down") a.downvotes.push(userId);
    await a.save();
    res.json({
      ok: true,
      upvotes: a.upvotes.length,
      downvotes: a.downvotes.length,
    });
  } catch (err) {
    next(err);
  }
};
