const express = require("express");
const router = express.Router();
const commentController = require("../controllers/commentController");
const { protect } = require("../middleware/authMiddleware");

router.post("/:type/:id/comments", protect, commentController.create);
router.delete("/comments/:id", protect, commentController.remove);

module.exports = router;
