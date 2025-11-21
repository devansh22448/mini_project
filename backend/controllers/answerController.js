const Answer = require("../models/Answer");
const Question = require("../models/Question");
const Notification = require("../models/Notification");
let io;
try {
  io = require("../server").io;
} catch (e) {
  io = null;
}

exports.create = async (req, res, next) => {
  try {
    const { body } = req.body;
    const questionId = req.params.id;
    const answer = await Answer.create({
      body,
      author: req.user.id,
      question: questionId,
    });
    // notify question author
    try {
      const question = await Question.findById(questionId).populate("author");
      if (
        question &&
        question.author &&
        String(question.author._id) !== String(req.user.id)
      ) {
        const notif = await Notification.create({
          user: question.author._id,
          type: "answer",
          payload: { questionId, answerId: answer._id, by: req.user.id },
        });
        if (io) io.to(String(question.author._id)).emit("notification", notif);
      }
    } catch (err) {
      console.warn("Notify failed", err.message);
    }
    res.status(201).json({ answer });
  } catch (err) {
    next(err);
  }
};

exports.listForQuestion = async (req, res, next) => {
  try {
    const questionId = req.params.id;
    const answers = await Answer.find({
      question: questionId,
      isDeleted: false,
    })
      .populate("author", "name avatar")
      .sort({ createdAt: -1 });
    res.json({ answers });
  } catch (err) {
    next(err);
  }
};

exports.listForUser = async (req, res, next) => {
  try {
    const userId = req.params.id;
    const answers = await Answer.find({ author: userId, isDeleted: false })
      .populate("question", "title")
      .sort({ createdAt: -1 });
    res.json({ answers });
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const answer = await Answer.findById(req.params.id);
    if (!answer) return res.status(404).json({ message: "Not found" });
    if (
      String(answer.author) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      return res.status(403).json({ message: "Forbidden" });
    answer.body = req.body.body || answer.body;
    await answer.save();
    res.json({ answer });
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const answer = await Answer.findById(req.params.id);
    if (!answer) return res.status(404).json({ message: "Not found" });
    if (
      String(answer.author) !== String(req.user.id) &&
      req.user.role !== "admin"
    )
      return res.status(403).json({ message: "Forbidden" });
    answer.isDeleted = true;
    await answer.save();
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};
