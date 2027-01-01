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
    if (!value("name") || !value("message"))
      return report("Please enter your name and a message.");
    set(true);
    report("");
    try {
      await contact({
        name: value("name"),
        email: value("email"),
        message: value("message"),
      });
      form.reset();
      report(
        "Message sent to the site log. Please email me directly for a reply.",
      );
    } catch {
      report("Delivery could not be confirmed. Please email me directly.");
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
          For hiring enquiries, please use the email link above. This form logs
          submissions on the server and does not send email. Please leave out
          confidential information.
        </p>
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
