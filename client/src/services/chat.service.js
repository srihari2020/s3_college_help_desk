import { api } from "./api.js";

export const sendMessage = async (message) => {
  const res = await api.post("/chat/message", { message });
  if (!res.success || !res.data?.message) {
    throw new Error(res.message || "Request failed");
  }
  return res.data.message;
};
