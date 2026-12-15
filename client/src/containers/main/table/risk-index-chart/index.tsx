import { useRef, useState } from "react";

import { ScenarioTag } from "@/components/scenario-scores";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import type { IndicatorStats } from "@/containers/main/table/columns";
import { RISK_CLASSES, riskColorFor } from "@/lib/risk-colormap";
import { cn } from "@/lib/utils";
import { useScenario } from "@/store";
import type { SCENARIO } from "@/types";

const formatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const SCENARIOS: { scenario: SCENARIO; label: string }[] = [
  { scenario: "low", label: "Low emissions" },
  { scenario: "high", label: "High emissions" },
];

type Range = { min: number; max: number };

const STICKY_HEADER_PADDING = { top: 40 };

function ScenarioTrack({
  label,
  range,
  stats,
  selected,
}: Readonly<{ label: string; range: Range; stats: IndicatorStats; selected: boolean }>) {
  const { min, mean, max } = stats;
  const toPercent = (value: number) => ((value - range.min) / (range.max - range.min)) * 100;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pointerTypeRef = useRef<string | null>(null);
  const [open, setOpen] = useState(false);
  const [scrollViewport, setScrollViewport] = useState<Element | null>(null);

  const onOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setScrollViewport(triggerRef.current?.closest("[data-slot=scroll-area-viewport]") ?? null);
    }
    setOpen(nextOpen);
  };

  return (
    <div className="relative h-px w-full bg-slate-300">
      {min !== null && mean !== null && max !== null && (
        <>
          <div
            className="absolute inset-y-0 rounded-xs bg-slate-700"
            style={{ left: `${toPercent(min)}%`, width: `${toPercent(max) - toPercent(min)}%` }}
          />
          <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger
              ref={triggerRef}
              onPointerEnter={(event) => event.pointerType === "mouse" && onOpenChange(true)}
              onPointerLeave={(event) => event.pointerType === "mouse" && onOpenChange(false)}
              onPointerDown={(event) => {
                pointerTypeRef.current = event.pointerType;
              }}
              onClick={(event) => {
                // Mouse users get the card on hover; a click would toggle it shut under the cursor.
                if (pointerTypeRef.current === "mouse") event.preventDefault();
                pointerTypeRef.current = null;
              }}
              aria-label={`${label}: mean ${formatter.format(mean)}`}
              className={cn(
                "absolute top-1/2 -translate-1/2 rotate-45 shadow-md",
                selected ? "size-2.5" : "size-2",
              )}
              style={{ left: `${toPercent(mean)}%`, backgroundColor: riskColorFor(mean) }}
            />
            <PopoverContent
              className="w-auto"
              side="top"
              sideOffset={8}
              collisionBoundary={scrollViewport}
              collisionPadding={STICKY_HEADER_PADDING}
              hideWhenDetached
              onOpenAutoFocus={(event) => event.preventDefault()}
              onCloseAutoFocus={(event) => event.preventDefault()}
            >
              <p className="mb-1 text-xs font-semibold">{label}</p>
              <ul className="flex flex-col gap-1 text-xs">
                <li>
                  Min: <span className="font-semibold">{formatter.format(min)}</span>
                </li>
                <li>
                  Mean: <span className="font-semibold">{formatter.format(mean)}</span>
                </li>
                <li>
                  Max: <span className="font-semibold">{formatter.format(max)}</span>
                </li>
              </ul>
            </PopoverContent>
          </Popover>
        </>
      )}
    </div>
  );
}

export function RiskIndexChart({
  range,
  values,
}: Readonly<{
  range: Range;
  values: Record<SCENARIO, IndicatorStats>;
}>) {
  const [selectedScenario] = useScenario();
  const toPercent = (value: number) => ((value - range.min) / (range.max - range.min)) * 100;

  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-6 min-w-0 flex-1 flex-col justify-center gap-3 before:absolute before:top-1/2 before:-left-1 before:h-7 before:-translate-y-1/2 before:border-l before:border-slate-300 after:absolute after:top-1/2 after:-right-1 after:h-7 after:-translate-y-1/2 after:border-r after:border-slate-300">
        {RISK_CLASSES.slice(1).map(({ min }) => (
          <div
            key={min}
            className="absolute top-1/2 h-7 -translate-1/2 border-l border-dotted border-slate-300"
            style={{ left: `${toPercent(min)}%` }}
          />
        ))}
        {SCENARIOS.map(({ scenario, label }) => (
          <ScenarioTrack
            key={scenario}
            label={label}
            range={range}
            stats={values[scenario]}
            selected={scenario === selectedScenario}
          />
        ))}
      </div>
      <ul className="flex w-13 shrink-0 flex-col gap-0.5 text-xs leading-4 tracking-[0.24px] text-slate-700">
        {SCENARIOS.map(({ scenario }) => {
          const { mean } = values[scenario];
          return (
            <li key={scenario} className="flex items-center gap-1">
              <ScenarioTag scenario={scenario} className="bg-slate-400" />
              {mean === null ? "N/A" : formatter.format(mean)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
