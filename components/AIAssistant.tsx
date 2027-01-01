import { getRecruiterAnswer, recruiterQuestions } from "../data/profile";
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { chat } from "../services/api";
export default function Assistant() {
  const [messages, update] = useState<
      { user: boolean; text: string; profile?: boolean; sources?: string[] }[]
    >([]),
    [input, set] = useState(""),
    [busy, wait] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, busy]);
  async function send(text: string) {
    if (busy || !text.trim()) return;
    update((old) => [...old, { user: true, text }]);
    set("");
    const localAnswer = getRecruiterAnswer(text.trim());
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
          text: "I couldn’t get a reply. You can still explore my projects using the link below or try again.",
        },
      ]);
    } finally {
      wait(false);
    }
  }
  return (
    <section className="page narrow">
      <div className="eyebrow">AI assistant</div>
      <h1 className="title">
        Ask about my work<span>.</span>
      </h1>
      <p>
        Hiring questions have answers from my profile. Other replies are
        AI-generated using tool-based retrieval across modular profile topics.
        Please keep personal information out of chat.
      </p>
      <div ref={log} role="log" className="log">
        {messages.map((m, i) => (
          <p className={m.user ? "user" : ""} key={i}>
            <strong>
              {m.user ? "You" : m.profile ? "Profile" : "Assistant"}
            </strong>
            {m.text}
            {m.sources && m.sources.length > 0 && (
              <small className="sources">
                Sources: {m.sources.join(" · ")}
              </small>
            )}
          </p>
        ))}
        {busy && <p>Thinking…</p>}
      </div>
      {!messages.length && (
        <div className="actions">
          {[
            "What did Rajkumar build in Fineract?",
            "What is his Java experience?",
            ...recruiterQuestions,
          ].map((q) => (
            <button className="btn" key={q} onClick={() => send(q)}>
              {q}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
      >
        <label>
          Your question
          <input
            value={input}
            onChange={(e) => set(e.target.value)}
            maxLength={800}
            required
          />
        </label>
        <div className="actions">
          <button className="btn primary" disabled={busy || !input.trim()}>
            Send
          </button>
          <button
            disabled={busy}
            type="button"
            onClick={() => {
              update([]);
              set("");
            }}
          >
            Clear chat
          </button>
          <Link to="/projects" className="accent">
            View projects →
          </Link>
        </div>
      </form>
    </section>
  );
}
