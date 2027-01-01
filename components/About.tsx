import { Link, useLocation } from "react-router-dom";
import { projects } from "./Projects";
import { Resume } from "./Home";
export default function About() {
  const work = useLocation().pathname === "/experience";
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
          <small>Software Developer · Sep 2023 – Dec 2026</small>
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
            I'm Rajkumar, a Java backend engineer based in Chennai. I like
            working on problems where a small change in a business rule can
            affect thousands of calculations.
          </p>
          <p>
            At Zuci Systems I took an Apache Fineract proof of concept into
            production with a small team. I built the bond module and worked on
            the integrations that connect lending and accounting. More recently,
            I investigated defects in an ERP system migrated from RPGLE to
            Python.
          </p>
          <h2>Recognition</h2>
          <p>
            Oracle Certified Associate, Java SE 8 Programmer · 2024
            <br />
            Cynosure Sky Walker Award · Q4 2025
          </p>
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
