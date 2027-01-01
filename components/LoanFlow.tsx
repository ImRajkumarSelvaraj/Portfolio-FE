import { FileInput, Layers, Landmark, ChartNoAxesCombined } from "lucide-react";
import "./loan-flow.css";

export default function LoanFlow({ systems }: { systems: string[] }) {
  const [origin, core, ledger, investments] = systems;
  return (
    <figure className="loan-flow" aria-label="Loan and bond system flow">
      <div className="flow-node">
        <FileInput aria-hidden />
        {origin}
      </div>
      <div className="flow-input" aria-hidden="true">
        <span>Loan data</span>
      </div>
      <div className="flow-node flow-core">
        <Layers aria-hidden />
        {core}
      </div>
      <div className="flow-fork" aria-hidden="true">
        <div />
        <div />
      </div>
      <div className="flow-targets">
        <div>
          <span>Accounting entries</span>
          <div className="flow-node">
            <Landmark aria-hidden />
            {ledger}
          </div>
        </div>
        <div>
          <span>Investment data</span>
          <div className="flow-node">
            <ChartNoAxesCombined aria-hidden />
            {investments}
          </div>
        </div>
      </div>
      <figcaption>
        REST APIs and scheduled jobs connect the four systems. Arrows show the
        main data flows.
      </figcaption>
    </figure>
  );
}
