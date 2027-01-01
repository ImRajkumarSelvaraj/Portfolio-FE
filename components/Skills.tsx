import { skills } from "../data/profile";
import { Tags } from "./Projects";
import { Link } from "react-router-dom";
export default function Skills() {
  return (
    <section className="page narrow">
      <div className="eyebrow">03 / Engineering</div>
      <h1 className="title">
        Skills<span>.</span>
      </h1>
      {Object.entries(skills).map(([name, items]) => (
        <div className="entry" key={name}>
          <h2>{name}</h2>
          <Tags items={items} />
        </div>
      ))}
      <Link to="/projects" className="accent">
        See these skills in use →
      </Link>
    </section>
  );
}
