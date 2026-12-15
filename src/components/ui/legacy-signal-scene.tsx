import { Activity, BellRing, Gem, Sparkles, Zap } from "lucide-react";

export function LegacySignalScene() {
  const tickerItems = [
    "Quote received",
    "Consent captured",
    "Lead scored",
    "Advisor matched",
    "Follow-up queued",
  ];

  return (
    <div className="gold-border gold-glow relative min-h-[520px] overflow-hidden rounded-card bg-paper">
      <div className="signal-grid absolute inset-0 opacity-70" />
      <div className="scan-line bg-brand-soft absolute inset-x-0 top-0 h-px" />

      <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-cream-300/28">
        <div className="pulse-ring absolute inset-0 rounded-full border border-brand-cream-300/45" />
        <div className="absolute inset-6 rounded-full border border-brand" />
        <div className="absolute inset-14 flex items-center justify-center rounded-full bg-paper text-brand shadow-2xl shadow-brand-cream-500/20">
          <Gem className="h-10 w-10" />
        </div>
      </div>

      <div className="float-panel absolute left-5 top-6 w-[230px] rounded-lg border border-line bg-canvas p-4 backdrop-blur">
        <div className="flex items-center justify-between">
          <span className="text-brand text-xs font-semibold uppercase">Protection score</span>
          <Sparkles className="h-4 w-4 text-brand" />
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-paper/15">
          <div className="bg-brand-soft h-full w-[82%] rounded-full" />
        </div>
        <p className="mt-3 text-2xl font-semibold text-ink">82 hot</p>
      </div>

      <div className="float-panel-delayed absolute bottom-24 right-5 w-[250px] rounded-lg border border-line bg-canvas p-4 backdrop-blur">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-brand-soft text-brand">
            <BellRing className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">Advisor alerted</p>
            <p className="text-xs text-ink-soft">Speed-to-lead workflow</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-5 right-5 overflow-hidden rounded-lg border border-line bg-brand-cream-100 py-3">
        <div className="ticker-track flex w-max gap-3 px-3">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center gap-2 rounded-md bg-paper px-3 py-2 text-xs font-semibold text-black"
            >
              <Zap className="h-3.5 w-3.5 text-brand" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute right-8 top-10 grid gap-2">
        {[68, 44, 78, 53, 90].map((height, index) => (
          <div key={height} className="flex h-16 items-end gap-1">
            <span className="w-2 rounded-t bg-brand-cream-300/80" style={{ height: `${height}%` }} />
            <span className="w-2 rounded-t bg-brand-cream-500/80" style={{ height: `${Math.max(24, height - 18)}%` }} />
            <span className="w-2 rounded-t bg-paper/50" style={{ height: `${Math.max(18, height - 28)}%` }} />
            {index === 2 ? <Activity className="ml-2 h-4 w-4 self-center text-brand" /> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
