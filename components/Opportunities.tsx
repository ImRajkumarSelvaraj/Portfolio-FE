import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import land from "../data/land.json";
import { CAREER_DATES, careerYearsBadge, profile } from "../data/profile";
import { useCareerNow } from "./useCareerNow";
import "./opportunities.css";

const places = [
  {
    name: "Europe",
    x: 381,
    y: 68,
    label: "Germany & Europe",
    description:
      "I’m particularly interested in Germany and welcome opportunities across Europe.",
  },
  {
    name: "Canada",
    x: 150,
    y: 57,
    label: "Canada",
    description:
      "I’m open to moving to Canada permanently for a Java backend role.",
  },
  {
    name: "Australia",
    x: 628,
    y: 220,
    label: "Australia",
    description:
      "I’m open to relocating permanently to Australia for a Java backend role.",
  },
  {
    name: "India",
    x: 520,
    y: 144,
    label: "Chennai",
    description:
      "I’m based in Chennai and can work remotely from India with an international team.",
  },
];
export function Highlights() {
  const now = useCareerNow();
  return (
    <dl className="highlights" aria-label="Professional highlights">
      {[
        [
          careerYearsBadge(CAREER_DATES.careerStart, now),
          "Years since career start",
        ],
        ["4", "Financial systems integrated"],
        ["2", "Domains · Finance and ERP"],
        ["1", "Java certification"],
      ].map(([number, title]) => (
        <div key={title}>
          <dt>{title}</dt>
          <dd>{number}</dd>
        </div>
      ))}
    </dl>
  );
}
export default function Opportunities() {
  const [selected, set] = useState(0);
  const place = places[selected];
  return (
    <section
      id="opportunities"
      aria-labelledby="op-title"
      className="opportunities"
    >
      <div>
        <div className="eyebrow">Global opportunities</div>
        <h2 id="op-title">
          Where I can work<span>.</span>
        </h2>
        <p>
          I’m looking for Java Backend Engineer roles worldwide. I’m open to
          permanent international relocation or international remote work from
          India.
        </p>
        <p>
          {profile.sponsorship} {profile.availability}
        </p>
        <div className="actions">
          <Link className="btn primary" to="/contact">
            Discuss a role <ArrowUpRight size={17} />
          </Link>
          <Link className="accent" to="/about">
            About me →
          </Link>
        </div>
      </div>
      <div className="regions">
        <svg
          viewBox="0 -14 720 314"
          role="img"
          aria-label="World map highlighting Chennai, Germany, Canada and Australia"
        >
          <defs>
            <pattern
              id="landDots"
              width="5"
              height="5"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2.5" cy="2.5" r="1.8" fill="#48736d" />
            </pattern>
          </defs>
          <path fill="url(#landDots)" d={land.path} />
          {selected !== 3 && (
            <path
              d={`M520 144 Q${(place.x + 520) / 2} ${Math.min(place.y, 144) - 66} ${place.x} ${place.y}`}
              fill="none"
              stroke="#76f5ca"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
          )}
          {places.map(({ name, x, y, label }, i) => (
            <g
              key={name}
              transform={`translate(${x} ${y})`}
              fill={i === selected ? "#76f5ca" : "#e3f4ed"}
            >
              <circle r={i === selected ? 18 : 11} opacity=".22" />
              <circle r={i === selected ? 7 : 5} />
              <text
                y={i < 2 ? -16 : 30}
                textAnchor="middle"
                fontSize="21"
                fontWeight="700"
                stroke="#0e1a1c"
                strokeWidth="5"
                paintOrder="stroke"
              >
                {label}
              </text>
            </g>
          ))}
        </svg>
        <div
          className="places"
          role="group"
          aria-label="Explore work locations"
        >
          {places.map(({ name }, i) => (
            <button
              key={name}
              aria-pressed={selected === i}
              onClick={() => set(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite">{place.description}</p>
      </div>
    </section>
  );
}
