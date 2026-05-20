import { createFileRoute, Link } from "@tanstack/react-router";
import { Plus, FolderKanban } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusPill } from "@/components/StatusPill";
import { projects } from "@/lib/mock-data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="text-sm text-muted-foreground">All QA projects across the organization.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="h-4 w-4" /> New Project</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create new project</DialogTitle>
              <DialogDescription>Set up a new QA workspace for your team and client.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-1.5"><Label>Project name</Label><Input placeholder="e.g. Orion Mobile App" /></div>
              <div className="space-y-1.5"><Label>Client</Label><Input placeholder="Client organization" /></div>
              <div className="space-y-1.5"><Label>Description</Label><Textarea rows={3} placeholder="Brief scope and goals…" /></div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button onClick={() => { setOpen(false); toast.success("Project created"); }}>Create project</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => (
          <Card key={p.id} className="transition-shadow hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <FolderKanban className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{p.name}</CardTitle>
                    <CardDescription className="text-xs">{p.id} · {p.client}</CardDescription>
                  </div>
                </div>
                <StatusPill value={p.status} />
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-muted-foreground">Execution progress</span>
                  <span className="font-medium tabular-nums">{p.progress}%</span>
                </div>
                <Progress value={p.progress} className="h-2" />
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="rounded-md bg-muted/50 p-2"><div className="font-semibold">{p.testCases}</div><div className="text-muted-foreground">Cases</div></div>
                <div className="rounded-md bg-success/10 p-2"><div className="font-semibold text-success">{p.passed}</div><div className="text-muted-foreground">Pass</div></div>
                <div className="rounded-md bg-destructive/10 p-2"><div className="font-semibold text-destructive">{p.failed}</div><div className="text-muted-foreground">Fail</div></div>
                <div className="rounded-md bg-warning/15 p-2"><div className="font-semibold text-warning-foreground">{p.blocked}</div><div className="text-muted-foreground">Block</div></div>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-muted-foreground">Updated {p.updatedAt}</span>
                <Button asChild size="sm" variant="ghost">
                  <Link to="/projects/$id" params={{ id: p.id }}>Open →</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
