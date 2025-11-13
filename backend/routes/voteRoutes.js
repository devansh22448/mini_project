const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const voteController = require("../controllers/voteController");

router.post("/questions/:id/vote", protect, voteController.voteQuestion);
router.post("/answers/:id/vote", protect, voteController.voteAnswer);

module.exports = router;
