import { useState } from "react";
import {
  FileInput,
  Layers,
  Landmark,
  ChartNoAxesCombined,
  ArrowDown,
} from "lucide-react";
import "./loan-flow.css";

const paths = [
  {
    name: "Overview",
    detail:
      "Both APIs bring data into Apache Fineract. A scheduled job transfers accounting entries to the General Ledger System.",
  },
  {
    name: "Origination",
    detail:
      "The Loan Origination System sends approved loan and bond data to Apache Fineract via REST API. Fineract manages the account and generates its repayment schedule.",
  },
  {
    name: "Bond sale",
    detail:
      "When an investor buys a bond, the External Investment Platform sends the sale to Apache Fineract via REST API. Fineract updates the account and recalculates its repayment schedule. No data flows back to the platform.",
  },
  {
    name: "Accounting",
    detail:
      "Apache Fineract generates accounting entries for financial transactions. A scheduled job transfers those entries to the General Ledger System for reporting.",
  },
];
function Transfer({ label, method }: { label: string; method: string }) {
  return (
    <div className="flow-transfer">
      <span>{label}</span>
      <b>{method}</b>
      <ArrowDown size={23} aria-hidden="true" />
    </div>
  );
}
export default function LoanFlow({ systems }: { systems: string[] }) {
  const [origin, core, ledger, investments] = systems;
  const [active, setActive] = useState(0);
  return (
    <figure className="loan-flow" aria-label="Loan and bond system flow">
      <div
        className="flow-options"
        role="group"
        aria-label="Highlight a workflow"
      >
        {paths.map(({ name }, index) => (
          <button
            key={name}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="flow-sources">
        {[origin, investments].map((name, index) => {
          const Icon = index === 0 ? FileInput : ChartNoAxesCombined;
          return (
            <div
              key={name}
              className={active === 0 || active === index + 1 ? "lit" : ""}
            >
              <div className="flow-node">
                <Icon aria-hidden />
                {name}
              </div>
              <Transfer
                label={
                  index === 0 ? "Approved loans & bonds" : "Bond sale data"
                }
                method="REST API"
              />
            </div>
          );
        })}
      </div>
      <div className="flow-node flow-core">
        <Layers aria-hidden />
        {core}
        <div className="flow-tasks">
          {["Repayment schedules", "Payouts & sales", "Accounting entries"].map(
            (task, i) => (
              <span
                key={task}
                className={
                  active === 0 || active === i + 1 || (active === 2 && i === 0)
                    ? "lit"
                    : ""
                }
              >
                {task}
              </span>
            ),
          )}
        </div>
      </div>
      <div
        className={
          active === 0 || active === 3 ? "flow-output lit" : "flow-output"
        }
      >
        <Transfer label="Accounting entries" method="Scheduled job" />
        <div className="flow-node">
          <Landmark aria-hidden />
          {ledger}
        </div>
      </div>
      <figcaption aria-live="polite">{paths[active].detail}</figcaption>
    </figure>
  );
}
