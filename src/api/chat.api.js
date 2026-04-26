import client from './client';
import { USE_MOCK_API } from '@/config/env';
import { MOCK_CHATS, MOCK_MESSAGES } from './mocks/chat.mock';

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

let chats = [...MOCK_CHATS];
let messages = { ...MOCK_MESSAGES };

/** Get all chat sessions for the current user. */
export async function getChats() {
  if (USE_MOCK_API) {
    await delay(350);
    return [...chats].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }
  const { data } = await client.get('/chats');
  return data;
}

/** Create a new chat session. */
export async function createChat(title = 'New Chat') {
  if (USE_MOCK_API) {
    await delay(300);
    const newChat = {
      id: `c${Date.now()}`,
      title,
      lastMessage: '',
      timestamp: new Date().toISOString(),
    };
    chats.unshift(newChat);
    messages[newChat.id] = [];
    return newChat;
  }
  const { data } = await client.post('/chats', { title });
  return data;
}

/** Get messages for a specific chat. */
export async function getMessages(chatId) {
  if (USE_MOCK_API) {
    await delay(250);
    return messages[chatId] ?? [];
  }
  const { data } = await client.get(`/chats/${chatId}/messages`);
  return data;
}

/**
 * Send a message to a chat.
 * In mock mode, returns a simulated assistant reply after a short delay.
 */
export async function sendMessage(chatId, content) {
  if (USE_MOCK_API) {
    const userMessage = {
      id: `m${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    if (!messages[chatId]) messages[chatId] = [];
    messages[chatId].push(userMessage);

    // Simulate assistant thinking
    await delay(1200);

    const assistantMessage = {
      id: `m${Date.now() + 1}`,
      role: 'assistant',
      content: `I received your message: **"${content}"**\n\nThis is a mock AI response. Once the real API is connected, this will be replaced by an actual AI-generated response based on your product knowledge base.`,
      timestamp: new Date().toISOString(),
    };
    messages[chatId].push(assistantMessage);

    // Update chat preview
    const chat = chats.find((c) => c.id === chatId);
    if (chat) {
      chat.lastMessage = assistantMessage.content.slice(0, 60) + '...';
      chat.timestamp = assistantMessage.timestamp;
    }

    return { userMessage, assistantMessage };
  }
  const { data } = await client.post(`/chats/${chatId}/messages`, { content });
  return data;
}

/** Delete a chat session and its messages. */
export async function deleteChat(chatId) {
  if (USE_MOCK_API) {
    await delay(300);
    chats = chats.filter((c) => c.id !== chatId);
    delete messages[chatId];
    return { success: true };
  }
  const { data } = await client.delete(`/chats/${chatId}`);
  return data;
}
