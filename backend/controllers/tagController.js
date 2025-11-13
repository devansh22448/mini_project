const Question = require("../models/Question");

exports.list = async (req, res, next) => {
  try {
    // aggregate tags with counts
    const tags = await Question.aggregate([
      { $unwind: "$tags" },
      { $group: { _id: "$tags", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 50 },
      { $project: { tag: "$_id", count: 1, _id: 0 } },
    ]);
    res.json({ tags });
  } catch (err) {
    next(err);
  }
};
