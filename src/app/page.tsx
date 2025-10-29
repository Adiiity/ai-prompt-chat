"use client";

import { useState, useEffect } from "react";

type Chat = {
  id: string;
  prompt: string;
  response: string;
};

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<Chat[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  // Load chat history
  useEffect(() => {
    const saved = localStorage.getItem("chatHistory");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // Save history when it changes
  useEffect(() => {
    localStorage.setItem("chatHistory", JSON.stringify(history));
  }, [history]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResponse(null);
    setError(null);

    const trimmed = prompt.trim();
    if (!trimmed) {
      setError("Please enter a prompt.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || `Error ${res.status}`);
      }

      const data = await res.json();
      const answer = data.text || "(no response)";
      setResponse(answer);

      // Save new chat entry
      const newChat: Chat = {
        id: Date.now().toString(),
        prompt: trimmed,
        response: answer,
      };
      setHistory((prev) => [newChat, ...prev]);
      setSelectedChatId(newChat.id); // highlight current
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectChat = (chatId: string) => {
    const chat = history.find((c) => c.id === chatId);
    if (chat) {
      setPrompt(chat.prompt);
      setResponse(chat.response);
      setError(null);
      setSelectedChatId(chatId);
      setDrawerOpen(false); // close drawer on selection (mobile UX)
    }
  };

  const handleClearPrompt = () => {
    setPrompt("");
    setResponse(null);
    setError(null);
    setSelectedChatId(null);
  };

  const handleClearHistory = () => {
    localStorage.removeItem("chatHistory");
    setHistory([]);
    setPrompt("");
    setResponse(null);
    setSelectedChatId(null);
  };

  return (
    <main className="min-h-screen bg-white text-gray-900 flex">
      {/* Sidebar drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-gray-100 border-r border-gray-200 shadow-md transform transition-transform duration-300 z-40
        ${drawerOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-300">
          <h2 className="text-lg font-semibold text-gray-800">Prompt History</h2>
          <button
            onClick={() => setDrawerOpen(false)}
            className="text-gray-500 hover:text-gray-800 text-xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100%-4rem)] p-3">
          {history.length === 0 ? (
            <p className="text-sm text-gray-500 p-2">No prompts yet.</p>
          ) : (
            <ul className="space-y-1">
              {history.map((chat) => (
                <li key={chat.id}>
                  <button
                    onClick={() => handleSelectChat(chat.id)}
                    className={`w-full text-left p-3 rounded-lg text-sm truncate ${
                      selectedChatId === chat.id
                        ? "bg-black text-white"
                        : "bg-white text-gray-800 hover:bg-gray-200"
                    }`}
                    title={chat.prompt}
                  >
                    {chat.prompt.length > 50
                      ? chat.prompt.slice(0, 50) + "..."
                      : chat.prompt}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {history.length > 0 && (
          <div className="p-3 border-t border-gray-300">
            <button
              onClick={handleClearHistory}
              className="w-full text-sm text-gray-500 hover:text-red-600"
            >
              Clear All
            </button>
          </div>
        )}
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-start py-10 px-6 md:px-16">
        {/* Top bar */}
        <div className="w-full flex items-center justify-between mb-8">
          <button
            onClick={() => setDrawerOpen(true)}
            className="px-3 py-2 text-sm font-medium border border-gray-300 rounded-lg shadow-sm hover:bg-gray-100"
          >
            ☰ History
          </button>
          <h1 className="text-2xl font-bold text-gray-800">AI Prompt Tester</h1>
          <div className="w-[4rem]" /> {/* spacer */}
        </div>

        {/* Prompt form */}
        <div className="max-w-2xl w-full">
          <form onSubmit={handleSubmit} className="space-y-4">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Type your question or prompt..."
              className="w-full border border-gray-300 rounded-xl p-4 text-sm shadow-sm text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-gray-400 focus:outline-none"
              rows={5}
            />

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-black text-white px-5 py-2.5 rounded-xl disabled:opacity-60"
              >
                {loading ? "Thinking..." : "Send"}
              </button>

              <button
                type="button"
                onClick={handleClearPrompt}
                className="border border-gray-300 bg-white px-5 py-2.5 rounded-xl"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Response display */}
          {error && (
            <div className="mt-6 p-4 border border-red-200 bg-red-50 text-red-700 rounded-xl">
              {error}
            </div>
          )}

          {response && !error && (
            <div className="mt-6 p-4 border border-gray-200 bg-gray-50 rounded-xl shadow-sm">
              <h2 className="font-semibold text-gray-700 mb-2">Response:</h2>
              <p className="whitespace-pre-wrap leading-relaxed">{response}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}