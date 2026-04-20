"use client";
// source_handbook: week11-hackathon-preparation

import { useState, useRef, useEffect } from "react";

const CHARACTERS = [
  { id: "batman",  label: "Batman",   emoji: "🦇" },
  { id: "ironman", label: "Iron Man", emoji: "🤖" },
  { id: "joker",   label: "Joker",    emoji: "🃏" },
];

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

export default function Home() {
  const [character, setCharacter] = useState("batman");
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const textareaRef = useRef(null);

  const currentChar = CHARACTERS.find((c) => c.id === character);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, loading]);

  // Auto-resize textarea
  function handleInputChange(e) {
    setInput(e.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 140) + "px";
    }
  }

  function handleCharacterChange(e) {
    setCharacter(e.target.value);
    setHistory([]); // fresh convo per character
  }

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg = { role: "user", content: text };
    const newHistory = [...history, userMsg];
    setHistory(newHistory);
    setInput("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          character,
          history: history, // send prior history for context
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");

      setHistory([...newHistory, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setHistory([
        ...newHistory,
        { role: "assistant", content: `[Error: ${err.message}]` },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="app" data-char={character}>
      {/* HEADER */}
      <header className="header">
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          <h1 className="header-title">
            CHAR<span>BOT</span>
          </h1>
          <div className="char-badge">
            <span>{currentChar.emoji}</span>
            <span>{currentChar.label}</span>
          </div>
        </div>

        <div className="character-select-wrap">
          <span className="character-label">Character</span>
          <select
            className="character-select"
            value={character}
            onChange={handleCharacterChange}
          >
            {CHARACTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.emoji} {c.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* CHAT */}
      <div className="chat-area">
        {history.length === 0 && !loading && (
          <div className="empty-state">
            <div className="empty-icon">{currentChar.emoji}</div>
            <p>
              Say something to <strong>{currentChar.label}</strong>.<br />
              They&apos;re waiting.
            </p>
          </div>
        )}

        {history.map((msg, i) => (
          <div key={i} className={`message ${msg.role === "user" ? "user" : "ai"}`}>
            <div className="message-avatar">
              {msg.role === "user" ? "👤" : currentChar.emoji}
            </div>
            <div className="bubble">{msg.content}</div>
          </div>
        ))}

        {loading && (
          <div className="message ai">
            <div className="message-avatar">{currentChar.emoji}</div>
            <div className="bubble">
              <div className="typing">
                <span /><span /><span />
              </div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* INPUT */}
      <div className="input-area">
        <div className="input-row">
          <textarea
            ref={textareaRef}
            className="message-input"
            placeholder={`Message ${currentChar.label}…`}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            rows={1}
            disabled={loading}
          />
          <button
            className="send-btn"
            onClick={sendMessage}
            disabled={!input.trim() || loading}
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
