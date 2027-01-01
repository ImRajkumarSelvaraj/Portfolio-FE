import { getRecruiterAnswer, recruiterQuestions } from "../data/profile";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUp,
  Bot,
  Check,
  Copy,
  FileText,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { ApiError, chat, type ChatHistoryTurn } from "../services/api";
import MarkdownText from "./MarkdownText";
import "./assistant.css";

interface ChatMessage {
  user: boolean;
  text: string;
  profile?: boolean;
  error?: boolean;
  retryText?: string;
}

const HISTORY_KEY = "portfolio-chat-messages";
const MAX_HISTORY_MESSAGES = 6;

const AI_STARTERS = [
  "What did Rajkumar build in Fineract?",
  "What is his Java experience?",
];

function readSavedMessages(): ChatMessage[] {
  try {
    const raw = window.sessionStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ChatMessage =>
        !!item &&
        typeof item === "object" &&
        typeof (item as ChatMessage).user === "boolean" &&
        typeof (item as ChatMessage).text === "string",
    );
  } catch {
    return [];
  }
}

function buildHistory(msgs: ChatMessage[]): ChatHistoryTurn[] {
  const valid: ChatHistoryTurn[] = [];
  for (const m of msgs) {
    if (m.error) {
      // Drop the failed user prompt immediately before this error bubble.
      if (valid.length && valid[valid.length - 1].role === "user") {
        valid.pop();
      }
      continue;
    }
    const trimmed = m.text.trim();
    if (!trimmed) continue;
    valid.push({ role: m.user ? "user" : "model", text: trimmed });
  }
  // Ensure history ends on a model reply (never a dangling unanswered prompt).
  while (valid.length && valid[valid.length - 1].role === "user") {
    valid.pop();
  }
  const sliced = valid.slice(-MAX_HISTORY_MESSAGES);
  while (sliced.length && sliced[0].role !== "user") {
    sliced.shift();
  }
  return sliced;
}

export default function Assistant() {
  const [messages, update] = useState<ChatMessage[]>(readSavedMessages),
    [input, set] = useState(""),
    [busy, wait] = useState(false),
    [slowWait, setSlowWait] = useState(false),
    [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      if (messages.length) {
        window.sessionStorage.setItem(HISTORY_KEY, JSON.stringify(messages));
      } else {
        window.sessionStorage.removeItem(HISTORY_KEY);
      }
    } catch {
      // sessionStorage may be unavailable in private or restricted contexts.
    }
  }, [messages]);

  useEffect(() => {
    if (viewport.current && (messages.length > 0 || busy)) {
      viewport.current.scrollTop = viewport.current.scrollHeight;
    }
  }, [messages, busy]);

  useEffect(() => {
    if (!busy) {
      setSlowWait(false);
      return;
    }
    const timer = window.setTimeout(() => setSlowWait(true), 5000);
    return () => window.clearTimeout(timer);
  }, [busy]);

  async function send(text: string, retryIndex?: number) {
    const trimmed = text.trim();
    if (busy || !trimmed) return;
    const historySource =
      retryIndex !== undefined ? messages.slice(0, retryIndex) : messages;
    const history = buildHistory(historySource);

    if (retryIndex !== undefined) {
      update((old) => old.filter((_, idx) => idx !== retryIndex));
    } else {
      update((old) => [...old, { user: true, text }]);
      set("");
    }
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
      const { reply } = await chat(text, history);
      update((old) => [...old, { user: false, text: reply }]);
    } catch (err) {
      const isRateLimited = err instanceof ApiError && err.status === 429;
      update((old) => [
        ...old,
        {
          user: false,
          error: true,
          retryText: text,
          text: isRateLimited
            ? "Too many messages right now. Please wait a moment and try again."
            : "I couldn’t get a reply. You can still explore my projects using the link below or try again.",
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
    try {
      window.sessionStorage.removeItem(HISTORY_KEY);
    } catch {
      // Ignore storage errors.
    }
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
          handled by an AI tool-calling agent across modular profile topics.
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
                Tool-backed · AI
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
                      {m.error && m.retryText && (
                        <button
                          type="button"
                          className="retry-btn"
                          disabled={busy}
                          onClick={() => send(m.retryText!, i)}
                        >
                          <RotateCcw size={12} aria-hidden="true" />
                          Retry
                        </button>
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
                  <span className="typing-label">
                    {slowWait
                      ? "Waking up the assistant… (can take up to a minute on first visit)"
                      : "Thinking…"}
                  </span>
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
              placeholder="Ask about Rajkumar…"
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
