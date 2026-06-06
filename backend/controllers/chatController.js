const Message = require("../models/Message");
const Conversation = require("../models/Conversation");
const generateResponse = require("../services/geminiService");
const sendMessage = async (req, res) => {
  try {
    const { message, conversationId } = req.body;

    await Message.create({
      userId: req.user.id,
      conversationId,
      role: "user",
      content: message,
    });
    console.log("Updated Title", message);
    await Conversation.findByIdAndUpdate(
  conversationId,
  {
    title: message.substring(0, 30),
  }
);

    const reply = await generateResponse(message);

    await Message.create({
      userId: req.user.id,
      conversationId,
      role: "assistant",
      content: reply,
    });

    res.json({
      reply,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getHistory = async (req, res) => {
  try {
    const conversation = await Conversation.findOne({
      userId: req.user.id,
    });

    if (!conversation) {
      return res.json([]);
    }

    const messages = await Message.find({
      conversationId: conversation._id,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getConversations = async (req, res) => {
  try {
    console.log("req.user:", req.user);

    const conversations = await Conversation.find({
      userId: req.user.id,
    });

    console.log("Found:", conversations);

    res.json(conversations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const createConversation = async (req, res) => {
  try {
    const conversation = await Conversation.create({
      userId: req.user.id,
      title: "New Chat",
    });

    res.status(201).json(conversation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getConversationMessages = async (
  req,
  res
) => {
  try {
    const messages = await Message.find({
      conversationId: req.params.id,
    }).sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  sendMessage,
  getHistory,
  getConversations,
  createConversation,
  getConversationMessages
};