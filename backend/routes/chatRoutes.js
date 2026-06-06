const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
  sendMessage,
  getHistory,
  getConversations,
  createConversation,
  getConversationMessages
} = require("../controllers/chatController");

router.post("/", protect, sendMessage);
router.get("/history", protect, getHistory);
router.get("/conversations", protect, getConversations);
router.post("/conversations", protect, createConversation);
router.get(
  "/conversations/:id",
  protect,
  getConversationMessages
);

module.exports = router;