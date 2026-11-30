"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUp,
  Brain,
  HeartPulse,
  LoaderCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Explain the common causes of high blood pressure.",
  "What are the warning signs of malaria?",
  "Explain how blood glucose works.",
  "What should I know about pregnancy health?",
];

export default function AssistantPage() {
    useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const incomingQuestion = params.get("q");

    if (incomingQuestion) {
      setQuestion(incomingQuestion);
      window.history.replaceState({}, "", "/assistant");
    }
  }, []);
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(text?: string) {
    const content = (text || question).trim();

    if (!content || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      { role: "user", content },
    ];

    setMessages(updatedMessages);
    setQuestion("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages.slice(-12),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "The assistant is unavailable."
        );
      }

      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: result.answer,
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  function startNewChat() {
    if (loading) return;

    setMessages([]);
    setQuestion("");
    setError("");
  }

  return (
    <main className="assistant-shell">
      <style jsx>{`
        .assistant-shell {
          min-height: 100vh;
          background: var(--background);
          display: flex;
          flex-direction: column;
        }

        .topbar {
          height: 76px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: var(--primary);
          background: var(--primary-soft);
        }

        .brand h1 {
          font-size: 15px;
        }

        .brand p {
          font-size: 10px;
          color: var(--text-muted);
          margin-top: 3px;
        }

        .back {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 12px;
          text-decoration: none;
        }

        .workspace {
          width: 100%;
          max-width: 920px;
          margin: 0 auto;
          padding: 35px 22px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .intro {
          text-align: center;
          padding: 22px 0 30px;
        }

        .intro-icon {
          width: 62px;
          height: 62px;
          display: grid;
          place-items: center;
          margin: 0 auto 17px;
          color: var(--primary);
          background: var(--primary-soft);
          border: 1px solid var(--border);
          border-radius: 20px;
        }

        .intro h2 {
          font-size: clamp(23px, 4vw, 34px);
          letter-spacing: -1px;
        }

        .intro p {
          margin-top: 10px;
          font-size: 12px;
          line-height: 1.8;
        }

        .messages {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
          padding: 15px 0 30px;
        }

        .message {
          display: flex;
          gap: 12px;
          align-items: flex-start;
          max-width: 85%;
        }

        .message.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-icon {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 11px;
          color: var(--primary);
          background: var(--primary-soft);
        }

        .message.user .message-icon {
          color: #092820;
          background: var(--primary);
        }

        .bubble {
          padding: 14px 16px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--surface);
          font-size: 13px;
          line-height: 1.85;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .message.user .bubble {
          background: var(--primary-soft);
          border-color: rgba(85,221,192,.2);
        }

        .typing {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--text-secondary);
          font-size: 12px;
          padding: 12px;
        }

        .suggestions {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 10px;
          margin-bottom: 22px;
        }

        .suggestion {
          text-align: left;
          padding: 14px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 13px;
          color: var(--text-secondary);
          font-size: 11px;
          line-height: 1.6;
        }

        .suggestion:hover {
          border-color: var(--primary);
          color: var(--primary);
        }

        .composer {
          padding: 10px;
          display: flex;
          align-items: flex-end;
          gap: 10px;
          border: 1px solid var(--border-strong);
          background: var(--surface);
          border-radius: 17px;
        }

        .composer textarea {
          flex: 1;
          min-width: 0;
          min-height: 43px;
          max-height: 130px;
          resize: vertical;
          padding: 12px;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text-primary);
          font: inherit;
          font-size: 12px;
        }

        .send {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border: none;
          border-radius: 12px;
          background: var(--primary);
          color: #06231f;
        }

        .send:disabled {
          opacity: .4;
        }

        .error {
          padding: 12px;
          margin-bottom: 12px;
          color: #ff9e9e;
          background: rgba(255,80,80,.08);
          border: 1px solid rgba(255,80,80,.2);
          border-radius: 12px;
          font-size: 11px;
        }

        .disclaimer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          text-align: center;
          margin-top: 16px;
          color: var(--text-muted);
          font-size: 10px;
          line-height: 1.7;
        }

        .new-chat {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 13px;
          color: var(--text-secondary);
          border: 1px solid var(--border);
          background: transparent;
          border-radius: 10px;
          font-size: 11px;
        }

        @media(max-width:600px) {
          .topbar {
            padding: 0 15px;
            height: 67px;
          }

          .workspace {
            padding: 20px 14px;
          }

          .suggestions {
            grid-template-columns: 1fr;
          }

          .message {
            max-width: 96%;
          }

          .intro {
            padding-top: 30px;
          }
        }
      `}</style>

      <header className="topbar">
        <Link href="/" className="back">
          <ArrowLeft size={17} />
          Dashboard
        </Link>

        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={23} />
          </div>
          <div>
            <h1>MedNexa AI</h1>
            <p>Health Intelligence</p>
          </div>
        </div>

        <button className="new-chat" onClick={startNewChat}>
          <Plus size={15} />
          New chat
        </button>
      </header>

      <section className="workspace">
        {messages.length === 0 && (
          <div className="intro">
            <div className="intro-icon">
              <Brain size={32} />
            </div>

            <h2>Your health questions matter.</h2>

            <p>
              Explore medical information and understand
              health topics with MedNexa AI.
            </p>
          </div>
        )}

        <div className="messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.role}`}
            >
              <div className="message-icon">
                {message.role === "assistant" ? (
                  <Sparkles size={17} />
                ) : (
                  <HeartPulse size={17} />
                )}
              </div>

              <div className="bubble">
                {message.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="typing">
              <LoaderCircle size={17} />
              MedNexa AI is preparing a response...
            </div>
          )}
        </div>

        {messages.length === 0 && (
          <div className="suggestions">
            {suggestions.map((item) => (
              <button
                key={item}
                className="suggestion"
                onClick={() => sendMessage(item)}
              >
                {item}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        <form
          className="composer"
          onSubmit={(event) => {
            event.preventDefault();
            sendMessage();
          }}
        >
          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask MedNexa AI a health question..."
            maxLength={6000}
            disabled={loading}
          />

          <button
            className="send"
            type="submit"
            disabled={!question.trim() || loading}
            aria-label="Send message"
          >
            {loading ? (
              <LoaderCircle size={18} />
            ) : (
              <ArrowUp size={19} />
            )}
          </button>
        </form>

        <div className="disclaimer">
          <ShieldCheck size={14} />
          Health education only. Not a substitute for
          professional medical care.
        </div>
      </section>
    </main>
  );
}
