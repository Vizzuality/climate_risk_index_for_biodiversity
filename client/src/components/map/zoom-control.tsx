import { useMap } from "react-map-gl/mapbox";

import { MinusIcon } from "@/components/map/minus-icon";
import { PlusIcon } from "@/components/map/plus-icon";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function ZoomButton({
  label,
  onClick,
  children,
}: Readonly<{ label: string; onClick: () => void; children: React.ReactNode }>) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          aria-label={label}
          onClick={onClick}
          className="size-8 rounded-none bg-slate-200 p-0 text-slate-700 duration-100 ease-out hover:bg-slate-200 hover:text-teal-400 focus-visible:ring-inset"
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent
        side="left"
        className="rounded-[4px] border border-slate-300 bg-slate-50 text-sm leading-5 text-slate-700 shadow-md"
        arrowClassName="bg-transparent fill-transparent"
      >
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export function ZoomControl() {
  const { current: map } = useMap();

  return (
    <div className="hidden flex-col gap-px overflow-hidden rounded-full md:flex">
      <ZoomButton label="Zoom in" onClick={() => map?.zoomIn()}>
        <PlusIcon aria-hidden />
      </ZoomButton>
      <ZoomButton label="Zoom out" onClick={() => map?.zoomOut()}>
        <MinusIcon aria-hidden />
      </ZoomButton>
    </div>
  );
}
