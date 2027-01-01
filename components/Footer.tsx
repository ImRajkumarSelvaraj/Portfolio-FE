import { profile as p } from "../data/profile";
import { ArrowUpRight } from "lucide-react";
export function Social({ showEmail = true }: { showEmail?: boolean }) {
  return (
    <div className="links">
      <a href={p.github} target="_blank" rel="noopener noreferrer">
        GitHub <ArrowUpRight />
      </a>
      {p.linkedin && (
        <a href={p.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight />
        </a>
      )}
      {showEmail && (
        <a href={"mailto:" + p.email}>
          Email <ArrowUpRight />
        </a>
      )}
    </div>
  );
}
export default function Footer() {
  return (
    <footer className="wrap">
      <span>
        © {new Date().getFullYear()} {p.name}
      </span>
      <Social />
    </footer>
  );
}
