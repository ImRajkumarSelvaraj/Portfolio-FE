import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight, CodeXml } from "lucide-react";
export default function Navbar() {
  const [open, set] = useState(false);
  const location = useLocation();
  useEffect(() => set(false), [location]);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap bar">
        <Link className="brand" to="/">
          <CodeXml color="var(--mint)" size={28} />
          rajkumar<span>.dev</span>
        </Link>
        <nav id="navigation" className={open ? "open" : ""}>
          {["Home", "Experience", "Projects", "Skills", "About"].map((x) => (
            <NavLink key={x} to={x === "Home" ? "/" : "/" + x.toLowerCase()}>
              {x}
            </NavLink>
          ))}
          <NavLink className="mobileAssistant" to="/ai">
            Ask AI
          </NavLink>
        </nav>
        <Link className="btn small" to="/contact">
          Contact <ArrowUpRight size={16} />
        </Link>
        <button
          className="toggle"
          aria-controls="navigation"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
