"use client";

import {
  sendMessage,
  getHistory,
  getConversations,
  createConversation,
  getConversationMessages
} from "../../services/chatService";

import { useEffect, useRef, useState } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] =
  useState(null);
  const messagesEndRef = useRef(null);
  

useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/login";
    return;
  }

const fetchData = async () => {
  try {
    const historyRes = await getHistory();
    setMessages(historyRes.data);

    const convRes = await getConversations();
    setConversations(convRes.data);

    if (convRes.data.length > 0) {
      setSelectedConversation(
        convRes.data[0]._id
      );
    }
  } catch (error) {
    console.log(error);
  }
};

fetchData();

}, []);
 useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [messages]);
useEffect(() => {
  if (!selectedConversation) return;

  const loadMessages = async () => {
    try {
      const res = await getConversationMessages(
          selectedConversation
        );

      setMessages(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  loadMessages();
}, [selectedConversation]);
  const sendMessageHandler = async () => {
  if (!message.trim()) return;

  const userMessage = {
    role: "user",
    content: message,
  };

  setMessages((prev) => [...prev, userMessage]);

  const currentMessage = message;
  setMessage("");

  try {
  setLoading(true);

  const res = await sendMessage(currentMessage,selectedConversation);

  const aiMessage = {
    role: "assistant",
    content: res.data.reply,
  };

  setMessages((prev) => [...prev, aiMessage]);
  const convRes = await getConversations();
  setConversations(convRes.data);
} catch (error) {
  console.log(error);
} finally {
  setLoading(false);
}
};

  return (
    <div className="flex h-screen">
      <div className="w-64 border-r p-4">
  <button
    onClick={async () => {
      try {
        const res = await createConversation();

setConversations((prev) => [
  res.data,
  ...prev,
]);

setSelectedConversation(res.data._id);
setMessages([]);
      } catch (error) {
        console.log(error);
      }
    }}
    className="w-full bg-black text-white p-2 mb-4"
  >
    New Chat
  </button>

  {conversations.map((conv) => (
   <div
  key={conv._id}
  onClick={() =>
    setSelectedConversation(conv._id)
  }
  className={`p-2 border rounded mb-2 cursor-pointer ${
    selectedConversation === conv._id
      ? "bg-gray-300"
      : ""
  }`}
>
  {conv.title}
</div>
  ))}
</div>

<div className="flex-1 p-6">
      <h1 className="text-3xl font-bold mb-6">
        AI Chatbot
      </h1>

      <div className="border rounded p-4 h-[500px] overflow-y-auto">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`mb-3 flex ${msg.role === "user"
                ? "justify-end"
                : "justify-start"
              }`}
          >
  <div
    className={`max-w-[70%] p-3 rounded-lg ${
      msg.role === "user"
        ? "bg-blue-500 text-white"
        : "bg-gray-200 text-black"
    }`}
  >
    {msg.content}
  </div>
</div>
        ))}
      {loading && (
  <div className="text-gray-500 mt-2">
    AI is typing...
  </div>
)}
<div ref={messagesEndRef}></div>
      </div>

      <div className="flex gap-2 mt-4">
        <input
          className="border flex-1 p-2"
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          placeholder="Type your message..."
        />

 <button
  onClick={sendMessageHandler}
  className="bg-black text-white px-4"
>
  Send
</button>
      </div>
    </div>
  </div>
  );
}