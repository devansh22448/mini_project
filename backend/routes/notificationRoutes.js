const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const { protect } = require("../middleware/authMiddleware");

router.get("/", protect, notificationController.listForUser);
router.put("/:id/read", protect, notificationController.markRead);

module.exports = router;
