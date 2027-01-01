import { profile as p } from "../data/profile";
import { ArrowUpRight } from "lucide-react";
export function Social() {
  return (
    <div className="links">
      <a href={p.github}>
        GitHub <ArrowUpRight />
      </a>
      {p.linkedin && (
        <a href={p.linkedin}>
          LinkedIn <ArrowUpRight />
        </a>
      )}
      <a href={"mailto:" + p.email}>
        Email <ArrowUpRight />
      </a>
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
