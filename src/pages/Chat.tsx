import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Send,
  Plus,
  Trash2,
  Settings,
  X,
  Bot,
  User,
  Loader2,
  ChevronLeft,
  Key,
  MessageSquare,
} from "lucide-react";
import { useChatStore } from "../store/chatStore";
import { streamMessage } from "../lib/gemini";
import { cn } from "../lib/utils";

export default function Chat() {
  const navigate = useNavigate();
  const {
    conversations,
    activeConversationId,
    apiKey,
    isLoading,
    setApiKey,
    setLoading,
    createConversation,
    setActiveConversation,
    addMessage,
    updateConversationTitle,
    deleteConversation,
    getActiveConversation,
  } = useChatStore();

  const [input, setInput] = useState("");
  const [streamingText, setStreamingText] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const activeConv = getActiveConversation();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages, streamingText]);

  useEffect(() => {
    if (!activeConversationId && conversations.length === 0) {
      createConversation();
    } else if (!activeConversationId && conversations.length > 0) {
      setActiveConversation(conversations[0].id);
    }
  }, []);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;
    if (!apiKey) {
      setShowSettings(true);
      return;
    }

    let convId = activeConversationId;
    if (!convId) {
      convId = createConversation();
    }

    const userMessage = input.trim();
    setInput("");
    setStreamingText("");

    addMessage(convId, { role: "user", content: userMessage });

    const conv = conversations.find((c) => c.id === convId) ?? { messages: [] };
    const history = conv.messages.map((m) => ({
      role: m.role === "user" ? "user" as const : "model" as const,
      parts: [{ text: m.content }],
    }));

    setLoading(true);
    let fullResponse = "";

    try {
      fullResponse = await streamMessage(apiKey, history, userMessage, (chunk) => {
        setStreamingText((prev) => prev + chunk);
      });

      addMessage(convId, { role: "assistant", content: fullResponse });
      setStreamingText("");

      // Auto-title after first exchange
      const currentConv = useChatStore.getState().conversations.find(c => c.id === convId);
      if (currentConv && currentConv.title === "New Conversation") {
        const title = userMessage.slice(0, 50) + (userMessage.length > 50 ? "…" : "");
        updateConversationTitle(convId, title);
      }
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Something went wrong.";
      addMessage(convId, {
        role: "assistant",
        content: `❌ **Error:** ${errMsg}\n\nPlease check your API key in Settings.`,
      });
      setStreamingText("");
    } finally {
      setLoading(false);
    }
  }, [input, isLoading, apiKey, activeConversationId, conversations]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-[#0f0f13] text-white overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -280, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-72 flex-shrink-0 flex flex-col bg-[#12121a] border-r border-white/5"
          >
            {/* Sidebar Header */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2 text-violet-400 hover:text-violet-300 transition-colors"
              >
                <GraduationCap className="w-6 h-6" />
                <span className="font-bold text-base">EduMind AI</span>
              </button>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors p-1 rounded"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {/* New Chat */}
            <div className="p-3">
              <button
                onClick={() => createConversation()}
                className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/20 text-violet-300 text-sm font-medium transition-all"
              >
                <Plus className="w-4 h-4" />
                New Conversation
              </button>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-1">
              {conversations.length === 0 ? (
                <p className="text-zinc-600 text-xs text-center py-6">
                  No conversations yet
                </p>
              ) : (
                conversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConversation(conv.id)}
                    className={cn(
                      "group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-all",
                      conv.id === activeConversationId
                        ? "bg-violet-600/20 text-white border border-violet-500/20"
                        : "text-zinc-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="flex-1 truncate">{conv.title}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteConversation(conv.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Settings */}
            <div className="p-3 border-t border-white/5">
              <button
                onClick={() => { setTempKey(apiKey); setShowSettings(true); }}
                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-all text-sm"
              >
                <Settings className="w-4 h-4" />
                API Settings
                {!apiKey && (
                  <span className="ml-auto text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full">
                    Required
                  </span>
                )}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5 bg-[#12121a]">
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
          )}
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-medium text-white truncate">
              {activeConv?.title ?? "New Conversation"}
            </h1>
            <p className="text-xs text-zinc-500">
              {activeConv ? `${activeConv.messages.length} messages` : "Start a conversation"}
            </p>
          </div>
          {!apiKey && (
            <button
              onClick={() => { setTempKey(""); setShowSettings(true); }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium hover:bg-amber-500/20 transition-all"
            >
              <Key className="w-3.5 h-3.5" />
              Set API Key
            </button>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {(!activeConv || activeConv.messages.length === 0) && !streamingText ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center mb-6 shadow-xl shadow-violet-600/20">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-3">How can I help you learn?</h2>
              <p className="text-zinc-500 max-w-sm mb-8">
                Ask me anything — math, science, history, coding, languages. I'll explain it clearly, step by step.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
                {[
                  "Explain quantum entanglement simply",
                  "Help me solve this calculus problem",
                  "What caused World War I?",
                  "Teach me Python basics",
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => { setInput(prompt); textareaRef.current?.focus(); }}
                    className="px-4 py-3 rounded-xl bg-white/3 border border-white/8 hover:bg-white/6 hover:border-white/15 text-sm text-zinc-400 hover:text-white text-left transition-all"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
              {activeConv?.messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex gap-3",
                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div
                    className={cn(
                      "w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center",
                      msg.role === "user"
                        ? "bg-violet-600"
                        : "bg-gradient-to-br from-cyan-600 to-teal-600"
                    )}
                  >
                    {msg.role === "user" ? (
                      <User className="w-4 h-4 text-white" />
                    ) : (
                      <Bot className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      msg.role === "user"
                        ? "bg-violet-600/20 border border-violet-500/20 text-white"
                        : "bg-white/3 border border-white/5 text-zinc-100"
                    )}
                  >
                    {msg.role === "assistant" ? (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {msg.content}
                        </ReactMarkdown>
                      </div>
                    ) : (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Streaming */}
              {streamingText && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-cyan-600 to-teal-600">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed bg-white/3 border border-white/5 text-zinc-100">
                    <div className="prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {streamingText}
                      </ReactMarkdown>
                    </div>
                    <span className="inline-block w-2 h-4 bg-violet-400 animate-pulse ml-1 rounded-sm" />
                  </div>
                </div>
              )}

              {isLoading && !streamingText && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center bg-gradient-to-br from-cyan-600 to-teal-600">
                    <Loader2 className="w-4 h-4 text-white animate-spin" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white/3 border border-white/5 text-zinc-500 text-sm">
                    Thinking...
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <div className="px-4 py-4 border-t border-white/5 bg-[#12121a]">
          <div className="max-w-3xl mx-auto">
            <div className="relative flex items-end gap-2 bg-white/3 border border-white/10 rounded-2xl px-4 py-3 focus-within:border-violet-500/50 transition-colors">
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={apiKey ? "Ask me anything to learn…" : "Set your API key first…"}
                rows={1}
                disabled={isLoading}
                className="flex-1 bg-transparent resize-none outline-none text-sm text-white placeholder-zinc-600 max-h-40 scrollbar-none disabled:opacity-50"
                style={{ minHeight: "24px" }}
                onInput={(e) => {
                  const el = e.currentTarget;
                  el.style.height = "auto";
                  el.style.height = Math.min(el.scrollHeight, 160) + "px";
                }}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="w-9 h-9 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:bg-zinc-700 disabled:cursor-not-allowed flex items-center justify-center transition-all flex-shrink-0"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                ) : (
                  <Send className="w-4 h-4 text-white" />
                )}
              </button>
            </div>
            <p className="text-center text-xs text-zinc-700 mt-2">
              Press Enter to send · Shift+Enter for new line
            </p>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
            onClick={(e) => e.target === e.currentTarget && setShowSettings(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md bg-[#1a1a26] border border-white/10 rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold">API Settings</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">
                    Google Gemini API Key
                  </label>
                  <input
                    type="password"
                    value={tempKey}
                    onChange={(e) => setTempKey(e.target.value)}
                    placeholder="AIza..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-zinc-600 outline-none focus:border-violet-500/50 transition-colors font-mono"
                  />
                  <p className="text-xs text-zinc-600 mt-2">
                    Get your free API key from{" "}
                    <a
                      href="https://aistudio.google.com/app/apikey"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet-400 hover:underline"
                    >
                      Google AI Studio
                    </a>
                    . Your key is stored locally.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowSettings(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white text-sm font-medium transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setApiKey(tempKey.trim());
                    setShowSettings(false);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium transition-all"
                >
                  Save Key
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
