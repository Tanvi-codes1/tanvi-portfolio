import { Badge } from "@/components/ui/badge";

export function AvailabilityBadge() {
  return (
    <Badge variant="outline" className="gap-2 border-vibrant-teal/30 px-3 py-1 text-xs">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-vibrant-teal opacity-75" />
        <span className="relative inline-flex size-2 rounded-full bg-vibrant-teal" />
      </span>
      Available for Work
    </Badge>
  );
}
