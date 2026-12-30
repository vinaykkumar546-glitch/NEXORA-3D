import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./AIChat.css";

const API_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/ai/chat`

const welcomeMessage = {
  role: "assistant",
  text: "Hello! I'm NEXORA AI. How can I help you bring your next digital project to life?",
};

const suggestions = [
  "What services do you offer?",
  "Estimate my website budget",
  "Help me plan a 3D website",
];

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);
  const launcherRef = useRef(null);
  const loadingRef = useRef(false);

  // Automatically scroll to latest message

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({
        block: "nearest",
      });
    }
  }, [messages, loading, isOpen]);

  // Close chatbot with Escape key

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () =>
      window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  // Send message to NEXORA backend

  const sendMessage = async (message) => {
    const text = message.trim();

    if (!text || loadingRef.current) return;

    loadingRef.current = true;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: text,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/ai/chat`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          message: text,
        }),

        signal: AbortSignal.timeout(30000),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to generate a response."
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply,
        },
      ]);

    } catch (error) {
      setMessages((previous) => [
        ...previous,
        {
          role: "error",
          text:
            error.name === "TimeoutError"
              ? "The request timed out. Please try again."
              : error.message || "Unable to connect to NEXORA AI.",
        },
      ]);

    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  const clearChat = () => {
    if (loading) return;

    setMessages([welcomeMessage]);
    setInput("");
  };

  return createPortal(
    <div className="nexora-ai">

      {/* CHAT WINDOW */}

      {isOpen && (
        <aside
          className="nexora-ai-panel"
          id="nexora-ai-panel"
          aria-label="NEXORA AI assistant"
        >

          {/* HEADER */}

          <div className="nexora-ai-header">

            <div className="nexora-ai-identity">

              <div
                className="nexora-ai-avatar"
                aria-hidden="true"
              >
                ✳
              </div>

              <div>
                <h3>NEXORA AI</h3>

                <p>Digital Project Assistant</p>
              </div>

            </div>

            <div className="nexora-ai-controls">

              <button
                type="button"
                onClick={clearChat}
                disabled={loading}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                ↻
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close assistant"
              >
                ×
              </button>

            </div>

          </div>

          {/* MESSAGES */}

          <div
            className="nexora-ai-messages"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-busy={loading}
          >

            {messages.map((message, index) => (
              <div
                key={index}
                className={`nexora-ai-message ${message.role}`}
              >
                {message.text}
              </div>
            ))}

            {/* SUGGESTED QUESTIONS */}

            {messages.length === 1 && (
              <div className="nexora-ai-suggestions">

                <p>Start a conversation</p>

                {suggestions.map((question) => (
                  <button
                    type="button"
                    key={question}
                    onClick={() => sendMessage(question)}
                    disabled={loading}
                  >
                    {question}
                    <span aria-hidden="true">↗</span>
                  </button>
                ))}

              </div>
            )}

            {/* TYPING INDICATOR */}

            {loading && (
              <div
                className="nexora-ai-typing"
                role="status"
                aria-label="NEXORA AI is thinking"
              >
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            <div ref={chatEndRef}></div>

          </div>

          {/* INPUT */}

          <form
            className="nexora-ai-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              placeholder="Ask anything about your project..."
              aria-label="Your message"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={2000}
              autoComplete="off"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
            >
              ↑
            </button>

          </form>

          <div className="nexora-ai-footer">
            Powered by Google Gemini
            <small>Do not share confidential information.</small>
          </div>

        </aside>
      )}

      {/* FLOATING BUTTON */}

      <button
        type="button"
        ref={launcherRef}
        className={`nexora-ai-launcher ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={isOpen ? "nexora-ai-panel" : undefined}
        aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      >
        <span aria-hidden="true">{isOpen ? "×" : "✳"}</span>

        {!isOpen && <strong>Ask AI</strong>}
      </button>

    </div>,

    document.body
  );
}