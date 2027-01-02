import Opportunities, { Highlights } from "./Opportunities";
import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin } from "lucide-react";
import Stack from "./Stack";
import Projects from "./Projects";
import {
  CAREER_DATES,
  EMPLOYMENT,
  careerDuration,
  profile,
} from "../data/profile";
import { useCareerNow } from "./useCareerNow";
import pdf from "../data/resume.pdf?url";
export function Resume() {
  return (
    <a href={pdf} download="Rajkumar_Selvaraj_Resume.pdf" className="btn">
      <Download size={17} /> Download résumé
    </a>
  );
}
export default function Home() {
  const now = useCareerNow();
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow flex items-center gap-3">
            <i /> Open to international opportunities
          </div>
          <h1>
            Rajkumar
            <br />
            Selvaraj<span>.</span>
          </h1>
          <h2>{EMPLOYMENT.specialization}</h2>
          <div className="hero-role">
            {EMPLOYMENT.designation} · {EMPLOYMENT.employer}
          </div>
          <p>
            I have experience in Java and Spring Boot backend engineering across
            financial systems and enterprise applications—spanning Apache
            Fineract customization, loan and bond workflows, financial
            calculations, REST APIs, external integrations, database
            optimization, CI/CD, cloud deployments, and direct international
            client collaboration.
          </p>
          <p className="mobility">
            Open to permanent international relocation and remote work from
            India. {profile.sponsorship}
          </p>
          <div className="actions">
            <Link className="btn primary" to="/projects">
              View projects <ArrowRight size={18} />
            </Link>
            <Resume />
            <Link to="/contact" className="accent hero-contact">
              Contact me ↗
            </Link>
          </div>
          <div className="meta">
            <span className="meta-item">
              <MapPin size={15} /> {profile.location}
            </span>
            <b aria-hidden="true" />
            <span>
              {careerDuration(CAREER_DATES.careerStart, now)} since career start
            </span>
          </div>
        </div>
        <Stack />
      </section>
      <Highlights />
      <Projects featured />
      <Opportunities />
    </>
  );
}
