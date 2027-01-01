import { useState } from "react";
const layers = ["REST API", "Spring Boot", "PostgreSQL"];
export default function Stack() {
  const [active, set] = useState(1);
  return (
    <div className="diagram">
      <svg
        viewBox="0 0 500 430"
        aria-label="Illustrative backend stack with three selectable layers"
        role="img"
      >
        <defs>
          <pattern
            id="dots"
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="#61978c" opacity=".35" />
          </pattern>
          <linearGradient id="panel" x2="1" y2=".7">
            <stop stopColor="#1c544e" />
            <stop offset=".52" stopColor="#143431" />
            <stop offset="1" stopColor="#0c2023" />
          </linearGradient>
          <linearGradient id="rim">
            <stop stopColor="#1f8578" />
            <stop offset=".5" stopColor="#84ffe0" />
            <stop offset=".51" stopColor="#198f80" />
            <stop offset="1" stopColor="#11534d" />
          </linearGradient>
          <filter id="glow" x="-60%" width="220%" y="-60%" height="220%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <path
            id="plate"
            d="M-131 5 Q-141 0 -131 -5 L-10 -68 Q0 -73 10 -68 L131 -5 Q141 0 131 5 L10 68 Q0 73 -10 68Z"
          />
        </defs>
        <rect width="500" height="430" fill="url(#dots)" />
        {[0, 1, 2, 3].map((i) => (
          <g
            key={i}
            transform={
              "translate(250 215) scale(" +
              (i % 2 ? -1 : 1) +
              " " +
              (i > 1 ? -1 : 1) +
              ")"
            }
            fill="none"
            stroke="#337568"
          >
            <path
              d="M60 -100 153 -148H207 M100 -51 181 -93H227 M102 -24 193 -71H241"
              strokeWidth=".9"
            />
            <circle cx="207" cy="-148" r="3" fill="#80f9d8" />
            <circle cx="227" cy="-93" r="3" />
            <circle r="3" fill="#82ffde">
              <animateMotion
                path="M241 -71H193L102 -24"
                dur="3s"
                begin={-i + "s"}
                repeatCount="indefinite"
              />
            </circle>
          </g>
        ))}
        {[2, 1, 0].map((i) => (
          <g
            key={i}
            transform={"translate(250 " + (122 + 85 * i) + ")"}
            onClick={() => set(i)}
            style={{ cursor: "pointer" }}
          >
            {active === i && (
              <use
                href="#plate"
                y="20"
                stroke="#56ffd4"
                strokeWidth="7"
                filter="url(#glow)"
              />
            )}
            <path
              d="M-136 0v16L-7 84Q0 88 7 84L136 16V0"
              fill={active === i ? "url(#rim)" : "#103633"}
              stroke="#51bda8"
            />
            <use
              href="#plate"
              fill="url(#panel)"
              stroke={active === i ? "#acffed" : "#59cdb5"}
              strokeWidth="1.6"
            />
            <use
              href="#plate"
              transform="scale(.88)"
              fill="none"
              stroke="#4da08c"
              strokeDasharray="3 4"
            />
            {[0, 1, 2, 3].map((j) => (
              <circle
                key={j}
                cx={88 + 9 * j}
                cy={49 - 4.8 * j}
                r="2"
                fill="#b5ffef"
              />
            ))}
            {i === 0 ? (
              <g
                transform="scale(1 .58) rotate(-12)"
                stroke="#91ffdc"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              >
                <path d="M-24 -19 -47 0 -24 19 M24 -19 47 0 24 19 M10 -32 -10 32" />
              </g>
            ) : null}
          </g>
        ))}
      </svg>
      <div className="tabs" aria-label="Highlight a layer">
        {layers.map((l, i) => (
          <button key={l} aria-pressed={i === active} onClick={() => set(i)}>
            {l}
          </button>
        ))}
      </div>
      <div className="caption">
        {
          [
            "Receives requests from client applications.",
            "Applies business rules and manages transactions.",
            "Stores records and their relationships.",
          ][active]
        }
      </div>
    </div>
  );
}
