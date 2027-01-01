import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin } from "lucide-react";
import Stack from "./Stack";
import Projects from "./Projects";
import { profile } from "../data/profile";
import pdf from "../data/resume.pdf?url";
export function Resume() {
  return (
    <a href={pdf} download="Rajkumar_Selvaraj_Resume.pdf" className="btn">
      <Download size={17} /> Download résumé
    </a>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow flex items-center gap-3">
            <i /> Open to opportunities
          </div>
          <h1>
            Rajkumar
            <br />
            Selvaraj<span>.</span>
          </h1>
          <h2>Java Backend Engineer</h2>
          <p>
            I build lending platforms and modernize enterprise software. My work
            spans bond calculations, ledger integrations and backend APIs.
          </p>
          <div className="actions">
            <Link className="btn primary" to="/projects">
              View projects <ArrowRight size={18} />
            </Link>
            <Resume />
          </div>
          <div className="meta">
            <MapPin size={15} />
            {profile.location} <b /> 3+ years of experience
          </div>
        </div>
        <Stack />
      </section>
      <Projects featured />
    </>
  );
}
