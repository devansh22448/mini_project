const Comment = require("../models/Comment");

exports.create = async (req, res, next) => {
  try {
    const { body } = req.body;
    const parentType = req.params.type === "questions" ? "Question" : "Answer";
    const parentId = req.params.id;
    const comment = await Comment.create({
      body,
      author: req.user.id,
      parentType,
      parentId,
    });
    res.status(201).json({ comment });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) return res.status(404).json({ message: "Not found" });
    if (
      String(comment.author) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      return res.status(403).json({ message: "Forbidden" });
    comment.isDeleted = true;
    await comment.save();
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};
