const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, text: true },
    body: { type: String, text: true },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    tags: [{ type: String, index: true }],
    images: [{ type: String }],
    upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    downvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    acceptedAnswer: { type: mongoose.Schema.Types.ObjectId, ref: "Answer" },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

questionSchema.index({ title: "text", body: "text", tags: "text" });

module.exports = mongoose.model("Question", questionSchema);
