import { formatNumber, formatZAR } from "@/lib/format";

interface BoqExampleProps {
  quantity: number;
  unit: string;
  rateZAR: number;
  enteredZAR: number;
  disclaimer: string;
}

/**
 * One illustrative BOQ line, with the correct amount and the difference
 * worked out from the figures, so the arithmetic on screen is always right.
 */
export function BoqExample({ quantity, unit, rateZAR, enteredZAR, disclaimer }: BoqExampleProps) {
  const correct = quantity * rateZAR;
  const difference = correct - enteredZAR;
  return (
    <figure className="border border-concrete-200 bg-white">
      <div
        className="overflow-x-auto"
        role="region"
        aria-label="Illustrative BOQ line, scrolls sideways on small screens"
        tabIndex={0}
      >
        <table className="w-full min-w-[32rem] text-left text-sm">
          <caption className="border-b border-concrete-200 p-4 text-left font-mono text-xs tracking-widest text-charcoal-600 uppercase">
            Illustrative BOQ line
          </caption>
          <thead>
            <tr className="border-b border-concrete-200">
              <th scope="col" className="p-4 font-semibold">
                Quantity
              </th>
              <th scope="col" className="p-4 font-semibold">
                Rate
              </th>
              <th scope="col" className="p-4 font-semibold">
                Entered amount
              </th>
              <th scope="col" className="p-4 font-semibold">
                Quantity × rate
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-4 font-mono">
                {formatNumber(quantity)} {unit}
              </td>
              <td className="p-4 font-mono">{formatZAR(rateZAR)}</td>
              <td className="p-4 font-mono text-red-700">{formatZAR(enteredZAR)}</td>
              <td className="p-4 font-mono font-semibold">{formatZAR(correct)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="border-t border-concrete-200 bg-concrete-50 p-4 text-sm">
        <strong>Amount understated by {formatZAR(difference)}.</strong>{" "}
        <span className="text-charcoal-600">{disclaimer}</span>
      </p>
    </figure>
  );
}
