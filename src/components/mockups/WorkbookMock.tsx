import { cn } from "@/lib/cn";
import { formatNumber, formatZAR } from "@/lib/format";
import { sampleBoq } from "@/content/sample-visuals";
import { WindowFrame } from "./WindowFrame";

/**
 * A pricing workbook mock-up: a short sample bill with an arithmetic check
 * column. Two sample lines carry deliberate errors, flagged in amber.
 */
export function WorkbookMock({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const lines = compact ? sampleBoq.slice(0, 4) : sampleBoq;
  const checked = lines.map((line) => ({
    ...line,
    diff: line.quantity * line.rate - line.entered,
  }));
  const queries = checked.filter((line) => line.diff !== 0).length;
  const total = checked.reduce((sum, line) => sum + line.quantity * line.rate, 0);
  return (
    <WindowFrame title="Pricing workbook · Bill 01" status="Checking" className={className}>
      <div className="overflow-hidden">
        <div className="grid grid-cols-[1.75rem_minmax(0,1fr)_4.25rem_1.25rem] gap-x-2 border-b border-white/10 px-4 py-2 font-mono text-[0.625rem] tracking-[0.14em] text-steel-400 uppercase sm:grid-cols-[2.5rem_minmax(0,1fr)_3.5rem_4rem_5.5rem_2rem] sm:gap-x-3">
          <span>Item</span>
          <span>Description</span>
          <span className="hidden text-right sm:block">Qty</span>
          <span className="hidden text-right sm:block">Rate</span>
          <span className="text-right">Amount</span>
          <span className="text-right">Chk</span>
        </div>
        {checked.map((line) => {
          const flag = line.diff !== 0;
          return (
            <div
              key={line.item}
              className={cn(
                "mock-row grid grid-cols-[2.25rem_1fr_4.5rem_5.5rem_2rem] items-center gap-x-3 border-b border-white/5 px-4 py-2 font-mono text-xs sm:grid-cols-[2.5rem_minmax(0,1fr)_3.5rem_4rem_5.5rem_2rem]",
                flag && "bg-amber-400/[0.06]",
              )}
            >
              <span className="text-steel-400">{line.item}</span>
              <span className="truncate font-sans text-steel-200">{line.description}</span>
              <span className="hidden text-right text-steel-300 sm:block">
                {formatNumber(line.quantity)}
              </span>
              <span className="hidden text-right text-steel-300 sm:block">
                {formatNumber(line.rate)}
              </span>
              <span className={cn("text-right", flag ? "text-amber-400" : "text-white")}>
                {formatNumber(line.entered)}
              </span>
              <span className="flex justify-end">
                <span
                  className={cn(
                    "grid size-4 place-items-center rounded-sm text-[0.625rem] font-bold",
                    flag ? "bg-amber-400 text-charcoal-950" : "bg-lime-400/15 text-lime-400",
                  )}
                >
                  {flag ? "!" : "✓"}
                </span>
              </span>
            </div>
          );
        })}
        <div className="grid grid-cols-2 gap-px bg-white/10">
          <div className="bg-charcoal-900/80 px-4 py-3">
            <p className="font-mono text-[0.625rem] tracking-[0.14em] text-steel-400 uppercase">
              Checked total
            </p>
            <p className="mt-1 font-mono text-base text-white">{formatZAR(total)}</p>
          </div>
          <div className="bg-charcoal-900/80 px-4 py-3">
            <p className="font-mono text-[0.625rem] tracking-[0.14em] text-steel-400 uppercase">
              Lines to query
            </p>
            <p className="mt-1 flex items-center gap-2 font-mono text-base text-amber-400">
              <span className="size-1.5 rounded-full bg-amber-400" />
              {queries} of {checked.length}
            </p>
          </div>
        </div>
      </div>
    </WindowFrame>
  );
}
