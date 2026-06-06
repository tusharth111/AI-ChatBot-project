import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/chat",
});

const getAuthHeader = () => {
  const token = localStorage.getItem("token");

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export const getHistory = async () => {
  return API.get(
    "/history",
    getAuthHeader()
  );
};

export const sendMessage = async (
  message,
  conversationId
) => {
  return API.post(
    "/",
    {
      message,
      conversationId,
    },
    getAuthHeader()
  );
};
export const getConversations = async () => {
  return API.get(
    "/conversations",
    getAuthHeader()
  );
};

export const createConversation = async () => {
  return API.post(
    "/conversations",
    {},
    getAuthHeader()
  );
};
export const getConversationMessages =
  async (conversationId) => {
    return API.get(
      `/conversations/${conversationId}`,
      getAuthHeader()
    );
  };