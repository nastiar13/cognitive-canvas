import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { Send, PlusCircle, Trash2, MessageSquare } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import Avatar from '@/components/ui/Avatar';
import Spinner from '@/components/ui/Spinner';
import { useAuth } from '@/hooks/useAuth';

function MessageBubble({ message }) {
  const isUser = message.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx('flex gap-3', isUser ? 'justify-end' : 'justify-start')}
    >
      {!isUser && (
        <div className="flex h-7 w-7 flex-shrink-0 mt-1 items-center justify-center rounded-full bg-gradient-to-br from-[#4648d4] to-[#6063ee]">
          <span className="text-[10px] font-bold text-white">AI</span>
        </div>
      )}
      <div
        className={clsx(
          'max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
          isUser
            ? 'bg-gradient-to-br from-[#4648d4] to-[#6063ee] text-white rounded-br-sm'
            : 'bg-white text-[#191c1e] shadow-[0_2px_16px_rgba(25,28,30,0.05)] rounded-bl-sm'
        )}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
    </motion.div>
  );
}

export default function ChatPage() {
  const { user } = useAuth();
  const {
    chats, activeChat, messages, isSending, isLoading,
    fetchChats, selectChat, startNewChat, sendMessage, removeChat,
  } = useChat();

  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => { fetchChats(); }, [fetchChats]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;
    const text = input;
    setInput('');
    if (!activeChat) {
      const chat = await startNewChat(text.slice(0, 40));
      await sendMessage(text);
    } else {
      await sendMessage(text);
    }
  };

  return (
    <div className="flex h-full gap-5">
      {/* ── Chat history sidebar ── */}
      <aside className="w-60 flex-shrink-0 flex flex-col gap-3">
        <button
          onClick={() => startNewChat('New Chat')}
          className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-[#4648d4] to-[#6063ee] px-4 py-2.5 text-sm font-medium text-white hover:opacity-90 transition-opacity"
        >
          <PlusCircle size={15} />
          New Chat
        </button>

        <div className="flex flex-col gap-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => selectChat(chat.id)}
              className={clsx(
                'group flex items-start gap-2.5 rounded-xl px-3 py-2.5 cursor-pointer transition-colors',
                activeChat === chat.id
                  ? 'bg-white shadow-[0_2px_12px_rgba(25,28,30,0.06)]'
                  : 'hover:bg-[#f2f4f6]'
              )}
            >
              <MessageSquare size={14} className="mt-0.5 flex-shrink-0 text-[#9ea5b0]" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-medium text-[#191c1e]">{chat.title}</p>
                <p className="truncate text-[10px] text-[#9ea5b0]">{chat.lastMessage}</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); removeChat(chat.id); }}
                className="hidden group-hover:flex items-center justify-center h-5 w-5 rounded-md text-[#9ea5b0] hover:text-red-500"
              >
                <Trash2 size={12} />
              </button>
            </div>
          ))}
        </div>
      </aside>

      {/* ── Chat canvas ── */}
      <div className="flex flex-1 flex-col rounded-3xl bg-white shadow-[0_4px_32px_rgba(25,28,30,0.05)] overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4">
          {!activeChat && messages.length === 0 && (
            <div className="flex flex-1 flex-col items-center justify-center text-center gap-3 h-full">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#4648d4] to-[#6063ee] flex items-center justify-center shadow-lg shadow-[#4648d4]/20">
                <MessageSquare size={24} className="text-white" />
              </div>
              <h2 className="text-base font-semibold text-[#191c1e]">Start a conversation</h2>
              <p className="text-sm text-[#9ea5b0] max-w-xs">
                Ask anything about your product catalog. Our AI knows your inventory.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="flex justify-center"><Spinner /></div>
          )}

          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {isSending && (
            <div className="flex gap-3">
              <div className="flex h-7 w-7 flex-shrink-0 mt-1 items-center justify-center rounded-full bg-gradient-to-br from-[#4648d4] to-[#6063ee]">
                <span className="text-[10px] font-bold text-white">AI</span>
              </div>
              <div className="rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-[0_2px_16px_rgba(25,28,30,0.05)]">
                <div className="flex gap-1 items-center h-4">
                  {[0,1,2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-[#9ea5b0]"
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input bar */}
        <div className="border-t border-[#f7f9fb] px-4 py-4">
          <form onSubmit={handleSend} className="flex items-center gap-3 rounded-2xl bg-[#f7f9fb] px-4 py-3">
            <Avatar name={user?.name} size="sm" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your products…"
              className="flex-1 bg-transparent text-sm text-[#191c1e] placeholder:text-[#9ea5b0] outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#4648d4] to-[#6063ee] text-white disabled:opacity-40 transition-opacity"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
