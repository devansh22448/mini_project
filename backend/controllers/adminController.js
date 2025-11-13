const Report = require("../models/Report");
const User = require("../models/User");
const Question = require("../models/Question");

exports.listReports = async (req, res, next) => {
  try {
    const reports = await Report.find()
      .populate("reporter", "name email")
      .sort({ createdAt: -1 });
    res.json({ reports });
  } catch (err) {
    next(err);
  }
};

exports.banUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { banned: true });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

exports.unbanUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, { banned: false });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};

exports.removeQuestion = async (req, res, next) => {
  try {
    await Question.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
};
