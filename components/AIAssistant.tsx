import { getRecruiterAnswer, recruiterQuestions } from "../data/profile";
import { useState, useRef, useEffect, Fragment } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUp,
  Bot,
  BookOpen,
  Check,
  Copy,
  FileText,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { chat } from "../services/api";
import MarkdownText from "./MarkdownText";
import "./assistant.css";

interface ChatMessage {
  user: boolean;
  text: string;
  profile?: boolean;
  error?: boolean;
  sources?: string[];
}

const AI_STARTERS = [
  "What did Rajkumar build in Fineract?",
  "What is his Java experience?",
];

export default function Assistant() {
  const [messages, update] = useState<ChatMessage[]>([]),
    [input, set] = useState(""),
    [busy, wait] = useState(false),
    [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (viewport.current && (messages.length > 0 || busy)) {
      viewport.current.scrollTop = viewport.current.scrollHeight;
    }
  }, [messages, busy]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (busy || !trimmed) return;
    update((old) => [...old, { user: true, text }]);
    set("");
    const localAnswer = getRecruiterAnswer(trimmed);
    if (localAnswer !== undefined) {
      update((old) => [
        ...old,
        { user: false, profile: true, text: localAnswer },
      ]);
      return;
    }
    wait(true);
    try {
      const { reply, sources } = await chat(text);
      update((old) => [...old, { user: false, text: reply, sources }]);
    } catch {
      update((old) => [
        ...old,
        {
          user: false,
          error: true,
          text: "I couldn’t get a reply. You can still explore my projects using the link below or try again.",
        },
      ]);
    } finally {
      wait(false);
    }
  }

  async function copyReply(index: number, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(
        () => setCopiedIndex((curr) => (curr === index ? null : curr)),
        1800,
      );
    } catch {
      // Clipboard API may be unavailable on restricted contexts.
    }
  }

  function clearChat() {
    update([]);
    set("");
    setCopiedIndex(null);
    inputRef.current?.focus();
  }

  return (
    <section className="assistant-page narrow">
      <div className="assistant-intro">
        <div className="eyebrow">AI assistant</div>
        <h1 className="title">
          Ask about my work<span>.</span>
        </h1>
        <p>
          Instant answers cover common hiring questions. Everything else is
          handled by a Gemini tool-calling agent across modular profile topics.
        </p>
      </div>

      <div className="chat-shell">
        <div className="chat-header">
          <div className="chat-identity">
            <span className="chat-avatar" aria-hidden="true">
              <Bot size={18} />
            </span>
            <div className="chat-header-text">
              <strong>Rajkumar’s AI Assistant</strong>
              <span>
                <i className="chat-status-dot" aria-hidden="true" />
                Tool-backed · Gemini
              </span>
            </div>
          </div>
          <button
            className="chat-clear-btn"
            disabled={busy || !messages.length}
            type="button"
            onClick={clearChat}
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>Clear chat</span>
          </button>
        </div>

        <div ref={viewport} className="chat-viewport">
          {!messages.length && !busy && (
            <div className="chat-empty">
              <span className="chat-empty-badge" aria-hidden="true">
                <Sparkles size={22} />
              </span>
              <h2>What would you like to know?</h2>
              <p>
                Ask about Apache Fineract, ERP modernization, skills, career
                timeline, relocation, or how to reach Rajkumar.
              </p>
              <div className="starter-groups">
                <div>
                  <span className="starter-group-label">
                    Ask the AI agent
                  </span>
                  <div className="starter-grid">
                    {AI_STARTERS.map((q) => (
                      <button
                        type="button"
                        className="starter-chip"
                        key={q}
                        onClick={() => send(q)}
                      >
                        <Sparkles size={14} aria-hidden="true" />
                        <span>{q}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="starter-group-label">
                    Instant profile answers
                  </span>
                  <div className="starter-grid">
                    {recruiterQuestions.map((q) => (
                      <button
                        type="button"
                        className="starter-chip"
                        key={q}
                        onClick={() => send(q)}
                      >
                        <span>{q}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            role="log"
            aria-live="polite"
            aria-label="Conversation"
            className="chat-log"
          >
            {messages.map((m, i) => (
              <div
                className={`chat-row ${m.user ? "user" : "assistant"}${m.error ? " error" : ""}`}
                key={i}
              >
                {!m.user && (
                  <span
                    className={`chat-avatar${m.profile ? " profile" : ""}`}
                    aria-hidden="true"
                  >
                    {m.profile ? <FileText size={16} /> : <Bot size={17} />}
                  </span>
                )}
                <div className="chat-bubble">
                  {m.user ? (
                    <>
                      <strong className="sr-only">You</strong>
                      <p className="chat-user-text">{m.text}</p>
                    </>
                  ) : (
                    <>
                      <div className="chat-meta-row">
                        <span className="chat-sender">
                          <strong>{m.profile ? "Profile" : "Assistant"}</strong>
                          <span className={`chat-tag${m.profile ? "" : " ai"}`}>
                            {m.profile ? "Instant" : "AI"}
                          </span>
                        </span>
                        {!m.error && (
                          <button
                            type="button"
                            className="copy-btn"
                            aria-label="Copy reply"
                            onClick={() => copyReply(i, m.text)}
                          >
                            {copiedIndex === i ? (
                              <>
                                <Check size={12} aria-hidden="true" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy size={12} aria-hidden="true" />
                                Copy
                              </>
                            )}
                          </button>
                        )}
                      </div>
                      <MarkdownText text={m.text} />
                      {m.sources && m.sources.length > 0 && (
                        <div className="chat-sources">
                          <span className="chat-sources-label">
                            <BookOpen size={12} aria-hidden="true" />
                            Sources:{" "}
                          </span>
                          {m.sources.map((src, idx) => (
                            <Fragment key={src}>
                              {idx > 0 && (
                                <span className="sr-only"> · </span>
                              )}
                              <span className="source-chip">{src}</span>
                            </Fragment>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}

            {busy && (
              <div className="chat-row assistant">
                <span className="chat-avatar" aria-hidden="true">
                  <Bot size={17} />
                </span>
                <div className="chat-bubble typing-bubble" role="status">
                  <span className="typing-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="typing-label">Thinking…</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <form
          className="chat-composer"
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
        >
          <div className="composer-box">
            <label htmlFor="ai-question-input" className="sr-only">
              Your question
            </label>
            <input
              ref={inputRef}
              id="ai-question-input"
              value={input}
              onChange={(e) => set(e.target.value)}
              placeholder="Ask about projects, skills, relocation, or contact…"
              maxLength={800}
              autoComplete="off"
              required
            />
            <button
              className="send-btn"
              disabled={busy || !input.trim()}
              type="submit"
            >
              <span>Send</span>
              <ArrowUp size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="composer-footer">
            <span>
              Please keep personal information out of chat.
              {input.length >= 650 ? ` (${input.length}/800)` : ""}
            </span>
            <Link to="/projects" className="accent">
              View projects →
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
