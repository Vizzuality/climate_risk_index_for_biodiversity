import { RiskBadge } from "@/components/risk-badge";
import type { ScenarioScores as Scores } from "@/lib/scenario-scores";
import { cn } from "@/lib/utils";
import type { SCENARIO } from "@/types";

type Range = { min: number | null; max: number | null };

const SCENARIOS: { scenario: SCENARIO; tag: string; label: string }[] = [
  { scenario: "low", tag: "L", label: "Low emissions scenario" },
  { scenario: "high", tag: "H", label: "High emissions scenario" },
];

const scoreFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function ScenarioTag({
  scenario,
  className,
}: Readonly<{ scenario: SCENARIO; className?: string }>) {
  const { tag, label } = SCENARIOS.find((s) => s.scenario === scenario)!;
  return (
    <span
      title={label}
      className={cn(
        "flex size-4 shrink-0 items-center justify-center rounded-[4px] bg-slate-500 text-[10px] font-semibold text-white",
        className,
      )}
    >
      <span aria-hidden>{tag}</span>
      <span className="sr-only">{label}</span>
    </span>
  );
}

function ScenarioValues({ render }: Readonly<{ render: (scenario: SCENARIO) => React.ReactNode }>) {
  return (
    <span className="flex items-center justify-end gap-4 text-sm leading-4 tabular-nums text-slate-700">
      {SCENARIOS.map(({ scenario }) => (
        <span key={scenario} className="flex items-center gap-1">
          <ScenarioTag scenario={scenario} />
          {render(scenario)}
        </span>
      ))}
    </span>
  );
}

export function ScenarioScores({ scores }: Readonly<{ scores: Scores }>) {
  return (
    <ScenarioValues
      render={(scenario) => {
        const score = scores[scenario];
        return score === null ? (
          "N/A"
        ) : (
          <>
            {scoreFormatter.format(score)}
            <RiskBadge value={score} />
          </>
        );
      }}
    />
  );
}

export function ScenarioRanges({ ranges }: Readonly<{ ranges: Record<SCENARIO, Range> }>) {
  return (
    <ScenarioValues
      render={(scenario) => {
        const { min, max } = ranges[scenario];
        return min === null || max === null
          ? "N/A"
          : `${scoreFormatter.format(min)} – ${scoreFormatter.format(max)}`;
      }}
    />
  );
}
