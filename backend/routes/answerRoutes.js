const express = require("express");
const router = express.Router();
const answerController = require("../controllers/answerController");
const { protect } = require("../middleware/authMiddleware");

router.post("/:id/answers", protect, answerController.create);
router.get("/:id/answers", answerController.listForQuestion);
router.put("/answers/:id", protect, answerController.update);
router.delete("/answers/:id", protect, answerController.remove);

module.exports = router;
