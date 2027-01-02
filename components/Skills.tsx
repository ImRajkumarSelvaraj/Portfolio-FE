import {
  Bug,
  Cloud,
  Database,
  GitBranch,
  Landmark,
  Network,
  Server,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { skills } from "../data/profile";
import { Tags } from "./Projects";
import "./skills.css";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Backend Development": Server,
  "Architecture & Integration": Network,
  "Financial Systems": Landmark,
  "Database & Persistence": Database,
  "Cloud & Deployment": Cloud,
  "CI/CD & Tools": GitBranch,
  "Testing & Troubleshooting": Bug,
};

export default function Skills() {
  return (
    <section className="page skills-page">
      <div className="eyebrow">03 / Engineering</div>
      <h1 className="title">
        Skills<span>.</span>
      </h1>
      <p className="skills-intro">
        Core backend engineering, financial systems, persistence, integration,
        cloud deployment, and troubleshooting technologies used across
        enterprise projects.
      </p>
      <div className="skills-grid">
        {Object.entries(skills).map(([name, items]) => {
          const Icon = CATEGORY_ICONS[name] || Server;
          return (
            <div className="entry skill-card" key={name}>
              <div className="skill-card-head">
                <span className="skill-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <h2>{name}</h2>
              </div>
              <Tags items={items} />
            </div>
          );
        })}
      </div>
      <div className="skills-footer">
        <Link to="/projects" className="accent">
          See these skills in use →
        </Link>
      </div>
    </section>
  );
}
