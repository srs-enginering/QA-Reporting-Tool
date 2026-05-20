import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const map: Record<string, string> = {
  Pass: "bg-success/15 text-success border-success/30",
  Fail: "bg-destructive/15 text-destructive border-destructive/30",
  Blocked: "bg-warning/25 text-warning-foreground border-warning/40",
  "Not Run": "bg-muted text-muted-foreground border-border",
  Open: "bg-destructive/15 text-destructive border-destructive/30",
  "In Progress": "bg-info/15 text-info border-info/30",
  Resolved: "bg-success/15 text-success border-success/30",
  Closed: "bg-muted text-muted-foreground border-border",
  Reopened: "bg-warning/25 text-warning-foreground border-warning/40",
  Active: "bg-success/15 text-success border-success/30",
  "On Hold": "bg-warning/25 text-warning-foreground border-warning/40",
  Completed: "bg-info/15 text-info border-info/30",
  Low: "bg-muted text-muted-foreground border-border",
  Medium: "bg-info/15 text-info border-info/30",
  High: "bg-warning/25 text-warning-foreground border-warning/40",
  Critical: "bg-destructive/15 text-destructive border-destructive/30",
};

export function StatusPill({ value }: { value: string }) {
  return (
    <Badge variant="outline" className={cn("font-medium", map[value] ?? "")}>
      {value}
    </Badge>
  );
}
