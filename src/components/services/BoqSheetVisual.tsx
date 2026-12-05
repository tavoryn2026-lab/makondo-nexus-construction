import { formatZAR } from "@/lib/format";
import { tenderPricing } from "@/content/tender-pricing";

/**
 * Coded hero illustration: an extract from a bill of quantities with one
 * line flagged by a pricing review. It replaces the placeholder photograph,
 * so the home page needs no stock or invented imagery.
 *
 * The flagged line uses the same worked example as the BOQ line check, so
 * the illustration and the interactive check tell one story. The other lines
 * are generic descriptions with no amounts, and the sheet is labelled as an
 * illustration. It is hidden from assistive technology because the hero's
 * text already says everything the picture shows.
 */
export function BoqSheetVisual() {
  const { quantity, unit, rateZAR, enteredZAR } = tenderPricing.example;
  const correct = quantity * rateZAR;

  const lines = [
    { item: "2.1", description: "Site clearance", status: "ok" },
    { item: "2.2", description: "Excavate for trenches", status: "ok" },
    { item: "2.3", description: "Concrete surface bed", status: "flag" },
    { item: "2.4", description: "Formwork to edges", status: "ok" },
    { item: "2.5", description: "Mesh reinforcement", status: "query" },
  ] as const;

  return (
    <div aria-hidden="true" className="border border-white/10 bg-charcoal-900 font-mono text-xs">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
        <span className="tracking-widest text-steel-300 uppercase">BOQ · Section 2 extract</span>
        <span className="border border-white/20 px-2 py-0.5 tracking-widest text-steel-300 uppercase">
          Illustration
        </span>
      </div>
      <ul className="divide-y divide-white/10">
        {lines.map((line) => (
          <li
            key={line.item}
            className={
              line.status === "flag"
                ? "border-l-4 border-green-500 bg-white/5 px-4 py-3 sm:px-5"
                : "border-l-4 border-transparent px-4 py-3 sm:px-5"
            }
          >
            <div className="flex items-center gap-3">
              <span className="w-8 shrink-0 text-steel-400">{line.item}</span>
              <span className="min-w-0 flex-1 truncate text-white">{line.description}</span>
              <span
                className={
                  line.status === "flag"
                    ? "shrink-0 text-green-400"
                    : line.status === "query"
                      ? "shrink-0 text-blue-400"
                      : "shrink-0 text-steel-400"
                }
              >
                {line.status === "flag" ? "Check" : line.status === "query" ? "Query" : "✓"}
              </span>
            </div>
            {line.status === "flag" ? (
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 pl-11 text-steel-300 sm:grid-cols-4">
                <div>
                  <dt className="text-steel-400">Qty</dt>
                  <dd className="text-white">
                    {quantity} {unit}
                  </dd>
                </div>
                <div>
                  <dt className="text-steel-400">Rate</dt>
                  <dd className="text-white">{formatZAR(rateZAR)}</dd>
                </div>
                <div>
                  <dt className="text-steel-400">Entered</dt>
                  <dd className="text-white line-through decoration-green-400">
                    {formatZAR(enteredZAR)}
                  </dd>
                </div>
                <div>
                  <dt className="text-steel-400">Should be</dt>
                  <dd className="font-bold text-green-400">{formatZAR(correct)}</dd>
                </div>
              </dl>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="border-t border-white/10 px-4 py-3 text-steel-400 sm:px-5">
        One misplaced zero, found before submission.
      </p>
    </div>
  );
}
