import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Bug, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StatusPill } from "@/components/StatusPill";
import { defects } from "@/lib/mock-data";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/defects")({
  component: DefectsPage,
});

function DefectsPage() {
  const [selected, setSelected] = useState(defects[0].id);
  const [comment, setComment] = useState("");
  const active = defects.find((d) => d.id === selected)!;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Defect Tracking</h1>
        <p className="text-sm text-muted-foreground">Track bugs from detection through resolution.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>All Defects</CardTitle>
            <CardDescription>{defects.length} defects across active projects</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assignee</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {defects.map((d) => (
                  <TableRow key={d.id} onClick={() => setSelected(d.id)} className={`cursor-pointer ${selected === d.id ? "bg-accent/60" : ""}`}>
                    <TableCell className="font-mono text-xs">{d.id}</TableCell>
                    <TableCell className="font-medium">{d.title}</TableCell>
                    <TableCell><StatusPill value={d.severity} /></TableCell>
                    <TableCell><StatusPill value={d.status} /></TableCell>
                    <TableCell className="text-muted-foreground">{d.assignee}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                    <Bug className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{active.title}</CardTitle>
                    <CardDescription className="text-xs">{active.id} · reported by {active.reporter} · {active.createdAt}</CardDescription>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md border border-border p-3">
                <div className="text-xs text-muted-foreground">Severity</div>
                <div className="mt-1"><StatusPill value={active.severity} /></div>
              </div>
              <div className="rounded-md border border-border p-3">
                <div className="text-xs text-muted-foreground">Status</div>
                <div className="mt-1"><StatusPill value={active.status} /></div>
              </div>
              <div className="rounded-md border border-border p-3">
                <div className="text-xs text-muted-foreground">Assigned Developer</div>
                <div className="mt-1 font-medium">{active.assignee}</div>
              </div>
              <div className="rounded-md border border-border p-3">
                <div className="text-xs text-muted-foreground">Project</div>
                <div className="mt-1 font-medium">{active.projectId}</div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold">Comments</h4>
              <div className="mt-3 space-y-3">
                {active.comments.map((c, i) => (
                  <div key={i} className="flex gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary/10 text-xs text-primary">{c.author.split(" ").map((s) => s[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 rounded-md border border-border bg-muted/40 p-3 text-sm">
                      <div className="flex justify-between text-xs">
                        <span className="font-medium">{c.author}</span>
                        <span className="text-muted-foreground">{c.at}</span>
                      </div>
                      <p className="mt-1">{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <Input placeholder="Add a comment…" value={comment} onChange={(e) => setComment(e.target.value)} />
                <Button onClick={() => { if (comment.trim()) { toast.success("Comment added"); setComment(""); } }}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
