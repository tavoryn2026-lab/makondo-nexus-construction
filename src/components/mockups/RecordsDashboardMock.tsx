import { cn } from "@/lib/cn";
import { formatZAR } from "@/lib/format";
import {
  sampleMonths,
  sampleOverview,
  sampleRecordRows,
  sampleTrackers,
} from "@/content/sample-visuals";
import { WindowFrame } from "./WindowFrame";

const statusTone: Record<string, string> = {
  Paid: "bg-lime-400/15 text-lime-400",
  Due: "bg-white/10 text-steel-200",
  Overdue: "bg-red-400/15 text-red-400",
};

/** A records workbook overview: tracker tabs, a sample bar chart and recent rows. */
export function RecordsDashboardMock({
  className,
  rows = true,
}: {
  className?: string;
  rows?: boolean;
}) {
  const max = Math.max(...sampleMonths.map((m) => m.invoiced));
  return (
    <WindowFrame
      title="Records workbook · Overview"
      status="Sample month"
      className={className}
    >
      <div className="flex gap-1 overflow-hidden border-b border-white/10 px-3 pt-2">
        {sampleTrackers.slice(0, 5).map((tab, i) => (
          <span
            key={tab.name}
            className={cn(
              "shrink-0 rounded-t-sm px-2.5 py-1.5 font-mono text-[0.625rem] tracking-wider whitespace-nowrap",
              i === 0 ? "bg-white/10 text-white" : "text-steel-400",
            )}
          >
            {tab.name}
            {tab.count ? <span className="ml-1.5 text-steel-500">{tab.count}</span> : null}
          </span>
        ))}
      </div>
      <div className="grid gap-px bg-white/10 sm:grid-cols-3">
        {[
          {
            k: "Customers still owe",
            v: formatZAR(sampleOverview.customersOwe),
            tone: "text-white",
          },
          {
            k: "Owed to suppliers",
            v: formatZAR(sampleOverview.owedToSuppliers),
            tone: "text-white",
          },
          {
            k: "Overdue",
            v: `${sampleOverview.overdueInvoices} invoice${sampleOverview.overdueInvoices === 1 ? "" : "s"}`,
            tone: "text-red-400",
          },
        ].map((kpi) => (
          <div key={kpi.k} className="bg-charcoal-900/80 px-4 py-3">
            <p className="min-h-8 font-mono text-[0.625rem] leading-4 tracking-[0.14em] text-steel-400 uppercase">
              {kpi.k}
            </p>
            <p className={cn("mt-1 font-mono text-base", kpi.tone)}>{kpi.v}</p>
          </div>
        ))}
      </div>
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center justify-between font-mono text-[0.625rem] tracking-[0.14em] text-steel-400 uppercase">
          <span>Invoiced vs paid · R thousand</span>
          <span className="flex gap-3">
            <span className="flex items-center gap-1.5">
              <span className="size-2 bg-steel-500" />
              Invoiced
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 bg-lime-400" />
              Paid
            </span>
          </span>
        </div>
        <div className="mt-3 grid h-28 grid-cols-6 items-end gap-3 border-b border-white/15">
          {sampleMonths.map((m) => (
            <div key={m.month} className="flex h-full items-end justify-center gap-1">
              <span
                className="mock-bar w-2.5 rounded-t-[1px] bg-steel-500/70"
                style={{ height: `${(m.invoiced / max) * 100}%` }}
              />
              <span
                className="mock-bar w-2.5 rounded-t-[1px] bg-lime-400"
                style={{ height: `${(m.paid / max) * 100}%` }}
              />
            </div>
          ))}
        </div>
        <div className="mt-1.5 grid grid-cols-6 gap-3 text-center font-mono text-[0.625rem] text-steel-400">
          {sampleMonths.map((m) => (
            <span key={m.month}>{m.month}</span>
          ))}
        </div>
      </div>
      {rows ? (
        <div className="border-t border-white/10">
          {sampleRecordRows.map((row) => (
            <div
              key={row.ref}
              className="mock-row grid grid-cols-[5.25rem_minmax(0,1fr)_auto_3.5rem] items-center gap-2 border-b border-white/5 px-4 py-2 font-mono text-xs last:border-0 sm:grid-cols-[6rem_minmax(0,1fr)_auto_4rem] sm:gap-3"
            >
              <span className="text-steel-400">{row.ref}</span>
              <span className="truncate font-sans text-steel-200">{row.party}</span>
              <span className="text-right text-white">{formatZAR(row.amount)}</span>
              <span
                className={cn(
                  "justify-self-end rounded-sm px-1.5 py-0.5 text-[0.625rem]",
                  statusTone[row.status],
                )}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </WindowFrame>
  );
}
