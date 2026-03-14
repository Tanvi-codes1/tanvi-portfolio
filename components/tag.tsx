import { Badge } from "@/components/ui/badge";

export function Tag({
  label,
  variant = "outline",
}: {
  label: string;
  variant?: "default" | "outline";
}) {
  return (
    <Badge variant={variant} className="text-xs font-normal">
      {label}
    </Badge>
  );
}
