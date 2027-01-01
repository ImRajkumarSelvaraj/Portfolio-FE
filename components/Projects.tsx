import { Link } from "react-router-dom";
import { ArrowUpRight, Landmark, Workflow, MessagesSquare } from "lucide-react";
import records from "../data/projects.json";
import type { Project } from "../types";
export const projects: Project[] = records;
export function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
export default function Projects({ featured = false }: { featured?: boolean }) {
  const Heading = featured ? "h2" : "h1";
  const CardHeading = featured ? "h3" : "h2";
  return (
    <section className="page">
      <div className="eyebrow">01 / Portfolio</div>
      <Heading className="title">
        {featured ? "Selected work" : "Projects"}
        <span>.</span>
      </Heading>
      <div className="cards">
        {projects.map((p, i) => {
          const Icon = [Landmark, Workflow, MessagesSquare][i] || Workflow;
          return (
            <Link key={p.id} className="card" to={"/projects/" + p.id}>
              <div className="flex justify-between items-center">
                <Icon size={29} />
                <ArrowUpRight />
              </div>
              <small>{p.domain}</small>
              <CardHeading>{p.title}</CardHeading>
              <p>{p.overview}</p>
              <Tags items={p.techStack.backend} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
