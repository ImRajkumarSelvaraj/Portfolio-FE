import { Link, useLocation } from "react-router-dom";
import { BadgeCheck, Trophy } from "lucide-react";
import { projects } from "./Projects";
import {
  AWARD,
  CAREER_DATES,
  CERTIFICATION,
  EMPLOYMENT,
  careerDuration,
  experienceHighlights,
  profile,
} from "../data/profile";
import { useCareerNow } from "./useCareerNow";
import { Resume } from "./Home";
export default function About() {
  const work = useLocation().pathname === "/experience";
  const now = useCareerNow();
  return (
    <article className="narrow page">
      <div className="eyebrow">{work ? "02 / Career" : "04 / Profile"}</div>
      <h1 className="title">
        {work ? "Experience" : "About me"}
        <span>.</span>
      </h1>
      {work ? (
        <>
          <h2>{EMPLOYMENT.employer}</h2>
          <small style={{ display: "block" }}>
            Internship · {EMPLOYMENT.internshipPeriod}
          </small>
          <small style={{ display: "block", marginTop: 6 }}>
            {EMPLOYMENT.designation} · {EMPLOYMENT.fullTimePeriod}
          </small>
          <div className="entry">
            <small>Key responsibilities</small>
            <ul className="role-list">
              {experienceHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {projects
            .slice(0, 2)
            .reverse()
            .map((p) => (
              <div className="entry" key={p.id}>
                <small>{p.duration}</small>
                <h3>{p.title}</h3>
                <p>{p.overview}</p>
                <Link className="accent" to={"/projects/" + p.id}>
                  Read case study →
                </Link>
              </div>
            ))}
        </>
      ) : (
        <>
          <p>
            I’m Rajkumar Selvaraj, a {EMPLOYMENT.designation} specializing in
            Java backend engineering, based in {profile.location}. My career
            started {careerDuration(CAREER_DATES.careerStart, now)} ago with my
            internship at {EMPLOYMENT.employer}, and my full-time career started{" "}
            {careerDuration(CAREER_DATES.fullTimeStart, now)} ago.
          </p>
          <p>
            My work focuses on Java and Spring Boot backend engineering across
            financial systems and enterprise applications—customizing Apache
            Fineract, implementing loan and bond management workflows, financial
            calculations, business logic, REST APIs, external integrations, SQL
            optimization, CI/CD pipeline customization, and cloud deployments.
          </p>
          <h2>Working with international teams</h2>
          <p>
            I collaborate directly with international clients and technical
            leads to clarify requirements, share progress in daily stand-ups,
            and resolve production defects. Across banking and ERP
            modernization, I have traced issues across API contracts, business
            rules, database views, SQL execution plans, and application logs.
          </p>
          <h2>What I’m looking for</h2>
          <p>
            I’m looking for Java Backend Engineer roles worldwide, especially in
            Germany and other European countries, Canada, and Australia, while
            remaining open to other countries. I’m open to permanent
            international relocation with employer-sponsored work authorization
            or remote work from India. {profile.availability}
          </p>
          <h2>Beyond engineering</h2>
          <p>
            Outside my professional responsibilities, I explore emerging
            technologies, AI-driven innovation, digital content creation, visual
            storytelling, and building personal projects. I am particularly
            interested in the intersection of technology and creativity,
            exploring how modern tools can enhance productivity, simplify
            workflows, and bring ideas to life.
          </p>
          <h2>Certifications &amp; recognition</h2>
          <div className="recognition">
            <div className="cert-card">
              <div className="cert-head">
                <span className="cert-icon" aria-hidden="true">
                  <BadgeCheck size={20} />
                </span>
                <small>Certification</small>
              </div>
              <strong>{CERTIFICATION.name}</strong>
              <p className="cert-meta">
                Issuer: {CERTIFICATION.issuer} · Issued: {CERTIFICATION.issued}
              </p>
              {CERTIFICATION.verifyUrl && (
                <a
                  className="accent cert-link"
                  href={CERTIFICATION.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Verify credential ↗
                </a>
              )}
            </div>
            <div className="cert-card">
              <div className="cert-head">
                <span className="cert-icon" aria-hidden="true">
                  <Trophy size={19} />
                </span>
                <small>Award · {AWARD.issued}</small>
              </div>
              <strong>{AWARD.name}</strong>
              <p className="cert-meta">Recognized at {EMPLOYMENT.employer}</p>
            </div>
          </div>
          <h2>Education</h2>
          <p>
            B.E. in Electronics and Communication Engineering
            <br />
            Muthayammal Engineering College · 2019 – 2023
          </p>
        </>
      )}
      <div className="actions">
        <Resume />
        <Link to="/contact" className="btn primary">
          Contact me
        </Link>
      </div>
    </article>
  );
}
