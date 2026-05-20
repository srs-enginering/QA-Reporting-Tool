import { createFileRoute } from "@tanstack/react-router";
import { Download, Eye, ShieldCheck } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { StatusPill } from "@/components/StatusPill";
import { projects, stats } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/client")({
  component: ClientView,
});

const pie = [
  { name: "Passed", value: stats.passed, color: "var(--success)" },
  { name: "Failed", value: stats.failed, color: "var(--destructive)" },
  { name: "Blocked", value: stats.blocked, color: "var(--warning)" },
];

function ClientView() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">Client Portal</h1>
            <Badge variant="secondary" className="gap-1"><Eye className="h-3 w-3" /> Read-only view</Badge>
          </div>
          <p className="text-sm text-muted-foreground">Real-time visibility into your QA engagements with SRS Engineering.</p>
        </div>
        <Button onClick={() => toast.success("Latest report downloading…")}>
          <Download className="h-4 w-4" /> Download latest report
        </Button>
      </div>

      <Card className="overflow-hidden border-primary/20 bg-gradient-to-br from-primary/5 via-card to-card">
        <CardContent className="flex flex-wrap items-center gap-6 p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">Your QA Health Score</h2>
            <p className="text-sm text-muted-foreground">Based on pass rate, defect velocity, and coverage</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-semibold text-primary">A+</div>
            <div className="text-xs text-muted-foreground">94 / 100</div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Engagement Overview</CardTitle>
            <CardDescription>Your active projects with SRS Engineering</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {projects.slice(0, 4).map((p) => (
              <div key={p.id} className="rounded-lg border border-border p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-medium">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.id}</p>
                  </div>
                  <StatusPill value={p.status} />
                </div>
                <div className="mt-3">
                  <div className="mb-1.5 flex justify-between text-xs">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium tabular-nums">{p.progress}%</span>
                  </div>
                  <Progress value={p.progress} className="h-2" />
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                  <div className="rounded-md bg-success/10 p-2 text-success"><div className="font-semibold">{p.passed}</div>passed</div>
                  <div className="rounded-md bg-destructive/10 p-2 text-destructive"><div className="font-semibold">{p.failed}</div>failed</div>
                  <div className="rounded-md bg-warning/15 p-2 text-warning-foreground"><div className="font-semibold">{p.blocked}</div>blocked</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overall Results</CardTitle>
            <CardDescription>All executed tests</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pie} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {pie.map((d, i) => <Cell key={i} fill={d.color} stroke="var(--card)" strokeWidth={2} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Reports</CardTitle>
          <CardDescription>Download deliverables shared with you</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border p-0">
          {[
            { name: "Sprint 24 — Execution Summary", date: "2 days ago", size: "1.4 MB" },
            { name: "Aurora Banking — Regression Report", date: "1 week ago", size: "2.8 MB" },
            { name: "MediTrack — UAT Sign-off Pack", date: "2 weeks ago", size: "4.1 MB" },
          ].map((r) => (
            <div key={r.name} className="flex items-center justify-between px-6 py-3 text-sm">
              <div>
                <div className="font-medium">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.date} · PDF · {r.size}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => toast.success("Downloading…")}><Download className="h-4 w-4" /></Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
