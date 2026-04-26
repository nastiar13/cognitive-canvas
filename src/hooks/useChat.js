import { useState, useCallback } from 'react';
import * as chatService from '@/services/chat.service';

export function useChat() {
  const [chats, setChats]               = useState([]);
  const [activeChat, setActiveChat]     = useState(null);
  const [messages, setMessages]         = useState([]);
  const [isSending, setIsSending]       = useState(false);
  const [isLoading, setIsLoading]       = useState(false);
  const [error, setError]               = useState(null);

  const fetchChats = useCallback(async () => {
    setIsLoading(true);
    try {
      const list = await chatService.fetchChats();
      setChats(list);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectChat = useCallback(async (chatId) => {
    setActiveChat(chatId);
    setIsLoading(true);
    try {
      const msgs = await chatService.fetchMessages(chatId);
      setMessages(msgs);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const startNewChat = useCallback(async (title) => {
    const chat = await chatService.startChat(title);
    setChats((prev) => [chat, ...prev]);
    setActiveChat(chat.id);
    setMessages([]);
    return chat;
  }, []);

  const sendMessage = useCallback(async (content) => {
    if (!activeChat) return;
    setIsSending(true);
    try {
      const { userMessage, assistantMessage } = await chatService.sendMessage(activeChat, content);
      setMessages((prev) => [...prev, userMessage, assistantMessage]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSending(false);
    }
  }, [activeChat]);

  const removeChat = useCallback(async (chatId) => {
    await chatService.removeChat(chatId);
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChat === chatId) {
      setActiveChat(null);
      setMessages([]);
    }
  }, [activeChat]);

  return {
    chats, activeChat, messages, isSending, isLoading, error,
    fetchChats, selectChat, startNewChat, sendMessage, removeChat,
  };
}
