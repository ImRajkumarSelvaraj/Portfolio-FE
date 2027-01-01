import LoanFlow from "./LoanFlow";
import { Link, useParams } from "react-router-dom";
import { projects, Tags } from "./Projects";
export default function ProjectDetails() {
  const { id } = useParams();
  const p = projects.find((item) => item.id === id);
  const showFlow =
    p?.id === "loan-bond-management-system" &&
    p.architecture?.components.length === 4;
  return (
    <article className="page narrow">
      <Link className="accent" to="/projects">
        ← All projects
      </Link>
      {!p ? (
        <h1 className="title">Project not found</h1>
      ) : (
        <>
          <h1 className="title">{p.title}</h1>
          <small>
            {p.role} · {p.duration}
          </small>
          <p>{p.overview}</p>
          <Tags items={Object.values(p.techStack).flat()} />
          {showFlow && (
            <button
              className="accent"
              style={{ marginTop: 20 }}
              onClick={() => {
                const title = document.getElementById("system-flow");
                title?.focus({ preventScroll: true });
                title?.scrollIntoView({ block: "start" });
              }}
            >
              View system flow ↓
            </button>
          )}
          <h2>Challenge</h2>
          <p>{p.problemStatement}</p>
          <h2>Approach</h2>
          <p>{p.solution}</p>
          {p.architecture && (
            <>
              <h2 id="system-flow" tabIndex={-1}>
                System architecture
              </h2>
              <p>{p.architecture.description}</p>
              {showFlow ? (
                <LoanFlow systems={p.architecture.components} />
              ) : (
                <Tags items={p.architecture.components} />
              )}
            </>
          )}
          {p.architecture?.changes && (
            <>
              <h2 id="workflow-changes">What changed</h2>
              <table className="flow-table" aria-labelledby="workflow-changes">
                <thead>
                  <tr>
                    <th scope="col">Before</th>
                    <th scope="col">With Fineract</th>
                  </tr>
                </thead>
                <tbody>
                  {p.architecture.changes.map(([before, after]) => (
                    <tr key={before}>
                      <td>{before}</td>
                      <td>{after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          {p.keyFeatures && (
            <details>
              <summary>Core features</summary>
              <ul>
                {p.keyFeatures.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </details>
          )}
          <h2>My contributions</h2>
          <ul>
            {p.responsibilities.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <h2>Outcome</h2>
          <ul>
            {p.impact.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="actions">
            {p.githubUrl && (
              <a
                className="btn"
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            )}
            {p.demoUrl && (
              <a className="btn primary" href={p.demoUrl}>
                Try the assistant
              </a>
            )}
            <Link className="btn" to="/contact">
              Get in touch
            </Link>
          </div>
        </>
      )}
    </article>
  );
}
