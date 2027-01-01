import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bot, X } from "lucide-react";
import "./chat-widget.css";

const DISMISS_KEY = "chat-prompt-dismissed";
const DOCK_SCROLL_Y = 120;

function readDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export default function ChatWidget() {
  const { pathname } = useLocation();
  const [docked, setDocked] = useState(false);
  const [dismissed, setDismissed] = useState(readDismissed);

  useEffect(() => {
    const syncScroll = () => setDocked(window.scrollY > DOCK_SCROLL_Y);
    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncScroll);
  }, [pathname]);

  function dismissPopup() {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // sessionStorage may be unavailable in private or restricted contexts.
    }
  }

  const isHome = pathname === "/";
  const showPopup = isHome && !docked && !dismissed;

  return (
    <div className={`chat-widget${docked ? " docked" : ""}`}>
      {isHome && !dismissed && (
        <div
          className={`chat-widget-popup${showPopup ? " open" : ""}`}
          role="note"
          aria-hidden={!showPopup}
        >
          <Link
            to="/ai"
            className="chat-widget-popup-link"
            tabIndex={showPopup ? 0 : -1}
          >
            Need help knowing about my boss? 👀
          </Link>
          <button
            type="button"
            className="chat-widget-dismiss"
            aria-label="Dismiss chat prompt"
            tabIndex={showPopup ? 0 : -1}
            onClick={dismissPopup}
          >
            <X size={13} aria-hidden="true" />
          </button>
        </div>
      )}
      <Link
        to="/ai"
        className="chat-widget-btn"
        aria-label="Ask AI about Rajkumar"
        title="Ask AI about Rajkumar"
      >
        <Bot size={21} aria-hidden="true" />
        <i className="chat-widget-dot" aria-hidden="true" />
      </Link>
    </div>
  );
}
