import { createFileRoute } from "@tanstack/react-router";
import { Download, FileText, TrendingUp, PieChart as PieIcon } from "lucide-react";
import {
  Line, LineChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend,
  Pie, PieChart, Cell, BarChart, Bar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { stats, trend, projects } from "@/lib/mock-data";
import { StatCard } from "@/components/StatCard";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/reports")({
  component: ReportsPage,
});

const sev = [
  { name: "Critical", value: 4, color: "var(--destructive)" },
  { name: "High", value: 7, color: "var(--warning)" },
  { name: "Medium", value: 12, color: "var(--info)" },
  { name: "Low", value: 5, color: "var(--muted-foreground)" },
];

function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
          <p className="text-sm text-muted-foreground">Executive summary and downloadable reports.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => toast.success("Report exported")}>
            <FileText className="h-4 w-4" /> Export CSV
          </Button>
          <Button onClick={() => toast.success("PDF report queued")}>
            <Download className="h-4 w-4" /> Download PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Executed" value={stats.passed + stats.failed + stats.blocked} icon={TrendingUp} tone="primary" />
        <StatCard label="Pass Rate" value={`${Math.round(stats.passed / (stats.passed + stats.failed + stats.blocked) * 100)}%`} icon={PieIcon} tone="success" />
        <StatCard label="Defects Open" value={11} icon={FileText} tone="destructive" />
        <StatCard label="Coverage" value="86%" icon={TrendingUp} tone="info" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Pass / Fail Trend (30 days)</CardTitle>
            <CardDescription>Daily test outcomes</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="passed" stroke="var(--success)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="failed" stroke="var(--destructive)" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Defect Severity Breakdown</CardTitle>
            <CardDescription>Currently open defects</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={sev} dataKey="value" nameKey="name" outerRadius={95} label={{ fontSize: 11, fill: "var(--foreground)" }}>
                  {sev.map((s, i) => <Cell key={i} fill={s.color} stroke="var(--card)" strokeWidth={2} />)}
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
          <CardTitle>Per-Project Execution</CardTitle>
          <CardDescription>Passed vs failed by project</CardDescription>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={projects.map((p) => ({ name: p.id, Passed: p.passed, Failed: p.failed, Blocked: p.blocked }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)" }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="Passed" stackId="a" fill="var(--success)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="Failed" stackId="a" fill="var(--destructive)" />
              <Bar dataKey="Blocked" stackId="a" fill="var(--warning)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
