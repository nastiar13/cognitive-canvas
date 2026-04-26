import * as chatApi from '@/api/chat.api';

export async function fetchChats() {
  return chatApi.getChats();
}

export async function startChat(title) {
  return chatApi.createChat(title);
}

export async function fetchMessages(chatId) {
  return chatApi.getMessages(chatId);
}

/**
 * Send a user message and return { userMessage, assistantMessage }.
 */
export async function sendMessage(chatId, content) {
  if (!chatId || !content?.trim()) throw new Error('chatId and content are required.');
  return chatApi.sendMessage(chatId, content.trim());
}

export async function removeChat(chatId) {
  return chatApi.deleteChat(chatId);
}
