import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ClipboardList,
  CheckCircle2,
  XCircle,
  AlertOctagon,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/StatCard";
import { StatusPill } from "@/components/StatusPill";
import { stats, trend, executions, defects, projects } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/_app/dashboard")({
  component: Dashboard,
});

const pieData = [
  { name: "Passed", value: stats.passed, color: "var(--success)" },
  { name: "Failed", value: stats.failed, color: "var(--destructive)" },
  { name: "Blocked", value: stats.blocked, color: "var(--warning)" },
  { name: "Not Run", value: stats.notRun, color: "var(--muted-foreground)" },
];

function Dashboard() {
  const totalRun = stats.passed + stats.failed + stats.blocked;
  const progress = Math.round((totalRun / stats.totalCases) * 100);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">QA Dashboard</h1>
          <p className="text-sm text-muted-foreground">Overview of test execution across all active projects.</p>
        </div>
        <Button asChild>
          <Link to="/reports">View Reports</Link>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <StatCard label="Total Test Cases" value={stats.totalCases} icon={ClipboardList} tone="primary" delta="+12 this week" />
        <StatCard label="Passed" value={stats.passed} icon={CheckCircle2} tone="success" delta={`${Math.round(stats.passed/totalRun*100)}% pass rate`} />
        <StatCard label="Failed" value={stats.failed} icon={XCircle} tone="destructive" delta="-3 vs last week" />
        <StatCard label="Blocked" value={stats.blocked} icon={AlertOctagon} tone="warning" delta="2 high priority" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2"><TrendingUp className="h-4 w-4 text-primary" /> Pass / Fail Trend</CardTitle>
              <CardDescription>Last 7 days of execution results</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="passed" name="Passed" fill="var(--success)" radius={[6, 6, 0, 0]} />
                <Bar dataKey="failed" name="Failed" fill="var(--destructive)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Execution Summary</CardTitle>
            <CardDescription>{progress}% of test cases executed</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>
                  {pieData.map((d, i) => (
                    <Cell key={i} fill={d.color} stroke="var(--card)" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--popover-foreground)" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Activity className="h-4 w-4 text-primary" /> Recent Executions</CardTitle>
            <CardDescription>Latest test runs across projects</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {executions.slice(0, 6).map((e) => (
                <div key={e.id} className="flex items-center justify-between gap-4 px-6 py-3 text-sm">
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-medium">{e.testCase}</div>
                    <div className="text-xs text-muted-foreground">{e.id} · {e.executedBy} · {e.executedAt}</div>
                  </div>
                  <StatusPill value={e.result} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Defect Summary</CardTitle>
            <CardDescription>By severity</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {(["Critical", "High", "Medium", "Low"] as const).map((sev) => {
              const count = defects.filter((d) => d.severity === sev).length;
              const pct = (count / defects.length) * 100;
              return (
                <div key={sev}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-medium">{sev}</span>
                    <span className="text-muted-foreground">{count} defects</span>
                  </div>
                  <Progress value={pct} className="h-2" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Project Progress</CardTitle>
          <CardDescription>Test execution status by project</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {projects.slice(0, 4).map((p) => (
            <div key={p.id} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <span className="font-medium">{p.name}</span>
                  <span className="ml-2 text-xs text-muted-foreground">{p.client}</span>
                </div>
                <div className="flex items-center gap-3">
                  <StatusPill value={p.status} />
                  <span className="w-10 text-right text-xs tabular-nums text-muted-foreground">{p.progress}%</span>
                </div>
              </div>
              <Progress value={p.progress} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
