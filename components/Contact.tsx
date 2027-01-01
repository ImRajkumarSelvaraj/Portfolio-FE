import { useState, type FormEvent } from "react";
import { contact } from "../services/api";
import { profile } from "../data/profile";
import { Social } from "./Footer";
export default function Contact() {
  const [busy, set] = useState(false),
    [status, report] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget,
      data = new FormData(form);
    const value = (k: string) => String(data.get(k) || "").trim();
    if (!value("name") || !value("email") || !value("message"))
      return report("Please enter your name, email, and a message.");
    set(true);
    report("");
    try {
      await contact({
        name: value("name"),
        email: value("email"),
        message: value("message"),
        ...(value("_gotcha") ? { _gotcha: value("_gotcha") } : {}),
      });
      form.reset();
      report(
        "Message sent! Thanks for reaching out — I’ll reply to your email soon.",
      );
    } catch {
      report(
        "Delivery could not be confirmed. Please try again or email me directly.",
      );
    } finally {
      set(false);
    }
  }
  return (
    <section className="page narrow">
      <div className="eyebrow">05 / Contact</div>
      <h1 className="title">
        Get in touch<span>.</span>
      </h1>
      <p>
        I’m open to Java backend roles worldwide, including remote work from
        India. {profile.sponsorship} {profile.availability}
      </p>
      <a className="accent" href={"mailto:" + profile.email}>
        {profile.email}
      </a>
      <Social showEmail={false} />
      <form onSubmit={send}>
        <p>
          Send a message using the form below or email me directly. Messages are
          delivered to my inbox. Please leave out confidential information.
        </p>
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ display: "none" }}
        />
        <label>
          Name
          <input required maxLength={100} autoComplete="name" name="name" />
        </label>
        <label>
          Email
          <input required type="email" autoComplete="email" name="email" />
        </label>
        <label>
          Message
          <textarea required maxLength={3000} rows={4} name="message" />
        </label>
        <button disabled={busy} className="btn primary">
          {busy ? "Sending…" : "Send message"}
        </button>
        <p role="status">{status}</p>
      </form>
    </section>
  );
}
