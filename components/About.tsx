import { Link, useLocation } from "react-router-dom";
import { projects } from "./Projects";
import { CAREER_DATES, careerDuration } from "../data/profile";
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
          <h2>Zuci Systems</h2>
          <small style={{ display: "block" }}>
            Internship · Nov 2022 – Jul 2023
          </small>
          <small style={{ display: "block", marginTop: 6 }}>
            Software Developer · Aug 2023 – Dec 2026
          </small>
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
            I’m Rajkumar Selvaraj, a Java backend engineer based in Chennai,
            India. My career started{" "}
            {careerDuration(CAREER_DATES.careerStart, now)} ago, including my
            internship. My full-time career started{" "}
            {careerDuration(CAREER_DATES.fullTimeStart, now)} ago. My work has
            focused on financial software and enterprise modernization. I
            especially enjoy translating business rules into code that people
            can rely on.
          </p>
          <p>
            One example is a bond that pays interest more often than it repays
            principal. I extended Apache Fineract to handle those separate
            schedules, then built the logic to recalculate payments after a
            sale.
          </p>
          <h2>Working with international teams</h2>
          <p>
            I worked directly with international clients and technical leads to
            clarify requirements, share progress in daily stand-ups and
            investigate issues. On an ERP migration, I traced defects across API
            responses, business rules and database views.
          </p>
          <h2>What I’m looking for</h2>
          <p>
            I’m looking for Java backend roles worldwide, especially in Germany
            and other European countries, Canada and Australia. I’m open to
            permanent relocation with employer visa sponsorship or remote work
            from India.
          </p>
          <h2>Beyond engineering</h2>
          <p>
            Outside my professional responsibilities, I explore emerging
            technologies, AI-driven innovation, digital content creation, and
            visual storytelling. I am particularly interested in the
            intersection of technology and creativity, exploring how modern
            tools can enhance productivity, simplify workflows, and bring
            innovative ideas to life.
          </p>
          <h2>Recognition</h2>
          <div className="recognition">
            <div>
              <small>Certification · 2024</small>
              <strong>Oracle Certified Associate, Java SE 8 Programmer</strong>
            </div>
            <div>
              <small>Award · Q4 2025</small>
              <strong>Cynosure Sky Walker Award</strong>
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
