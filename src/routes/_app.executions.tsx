import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Upload, Play, CheckCircle2, XCircle, AlertOctagon, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { StatusPill } from "@/components/StatusPill";
import { executions, testCases } from "@/lib/mock-data";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/executions")({
  component: ExecutionsPage,
});

function ExecutionsPage() {
  const [selected, setSelected] = useState(testCases[0].id);
  const [notes, setNotes] = useState("");
  const tc = testCases.find((t) => t.id === selected)!;

  const setResult = (r: string) => {
    toast.success(`${tc.id} marked as ${r}`);
    setNotes("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Test Execution</h1>
        <p className="text-sm text-muted-foreground">Run test cases and capture results in real time.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Play className="h-4 w-4 text-primary" /> Execute Test Case</CardTitle>
            <CardDescription>Select a test case and record results</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <Select value={selected} onValueChange={setSelected}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {testCases.slice(0, 20).map((t) => (
                  <SelectItem key={t.id} value={t.id}>{t.id} — {t.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{tc.title}</h3>
                <StatusPill value={tc.priority} />
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{tc.id} · {tc.module} · Assigned to {tc.assignee}</p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                <li>Navigate to the relevant page</li>
                <li>Perform the documented user action</li>
                <li>Verify the expected outcome appears</li>
                <li>Capture any anomalies and screenshots</li>
              </ol>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Execution notes</label>
              <Textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What did you observe?" />
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="text-xs">
                <Upload className="h-4 w-4" /> Attach screenshot
              </Button>
              <div className="flex h-9 items-center gap-1.5 rounded-md border border-dashed border-border px-3 text-xs text-muted-foreground">
                <ImageIcon className="h-3.5 w-3.5" /> No file attached
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button onClick={() => setResult("Pass")} className="bg-success text-success-foreground hover:bg-success/90">
                <CheckCircle2 className="h-4 w-4" /> Pass
              </Button>
              <Button onClick={() => setResult("Fail")} variant="destructive">
                <XCircle className="h-4 w-4" /> Fail
              </Button>
              <Button onClick={() => setResult("Blocked")} variant="outline">
                <AlertOctagon className="h-4 w-4" /> Blocked
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today's Run</CardTitle>
            <CardDescription>Your execution summary</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { l: "Passed", v: 18, c: "text-success", b: "bg-success/10" },
              { l: "Failed", v: 3, c: "text-destructive", b: "bg-destructive/10" },
              { l: "Blocked", v: 1, c: "text-warning-foreground", b: "bg-warning/15" },
            ].map((s) => (
              <div key={s.l} className={`flex items-center justify-between rounded-md px-3 py-2 ${s.b}`}>
                <span className="text-sm font-medium">{s.l}</span>
                <span className={`text-lg font-semibold tabular-nums ${s.c}`}>{s.v}</span>
              </div>
            ))}
            <div className="pt-2 text-center text-xs text-muted-foreground">22 executions · avg 4m 12s</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Execution History</CardTitle>
          <CardDescription>Recent test runs across all projects</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Execution</TableHead>
                <TableHead>Test Case</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Executed By</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>When</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {executions.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-mono text-xs">{e.id}</TableCell>
                  <TableCell className="font-medium">{e.testCase}</TableCell>
                  <TableCell><StatusPill value={e.result} /></TableCell>
                  <TableCell className="text-muted-foreground">{e.executedBy}</TableCell>
                  <TableCell className="tabular-nums text-muted-foreground">{e.duration}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{e.executedAt}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
