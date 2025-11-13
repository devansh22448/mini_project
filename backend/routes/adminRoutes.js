const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/reports", protect, adminOnly, adminController.listReports);
router.put("/ban-user/:id", protect, adminOnly, adminController.banUser);
router.put("/unban-user/:id", protect, adminOnly, adminController.unbanUser);
router.delete(
  "/remove-question/:id",
  protect,
  adminOnly,
  adminController.removeQuestion
);

module.exports = router;
