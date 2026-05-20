import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Users, Calendar, Building2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { StatusPill } from "@/components/StatusPill";
import { projects, testCases, defects } from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";

export const Route = createFileRoute("/_app/projects/$id")({
  component: ProjectDetail,
  notFoundComponent: () => (
    <div className="p-8 text-center text-muted-foreground">Project not found.</div>
  ),
  errorComponent: ({ error }) => (
    <div className="p-8 text-center text-destructive">{error.message}</div>
  ),
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.id);
    if (!project) throw notFound();
    return { project };
  },
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  const cases = testCases.filter((t) => t.projectId === project.id);
  const bugs = defects.filter((d) => d.projectId === project.id);

  return (
    <div className="space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link to="/projects"><ArrowLeft className="h-4 w-4" /> Back to projects</Link>
      </Button>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{project.name}</h1>
            <StatusPill value={project.status} />
          </div>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Building2 className="h-4 w-4" /> {project.client}</span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4" /> 6 testers</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Updated {project.updatedAt}</span>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: "Total Cases", value: project.testCases, tone: "" },
          { label: "Passed", value: project.passed, tone: "text-success" },
          { label: "Failed", value: project.failed, tone: "text-destructive" },
          { label: "Blocked", value: project.blocked, tone: "text-warning-foreground" },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
              <p className={`mt-1.5 text-2xl font-semibold tabular-nums ${s.tone}`}>{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Execution Progress</CardTitle>
          <CardDescription>{project.progress}% of cases executed</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={project.progress} className="h-3" />
        </CardContent>
      </Card>

      <Tabs defaultValue="cases">
        <TabsList>
          <TabsTrigger value="cases">Test Cases ({cases.length})</TabsTrigger>
          <TabsTrigger value="defects">Defects ({bugs.length})</TabsTrigger>
        </TabsList>
        <TabsContent value="cases" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Title</TableHead>
                  <TableHead>Module</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assignee</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cases.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-mono text-xs">{c.id}</TableCell>
                    <TableCell className="font-medium">{c.title}</TableCell>
                    <TableCell className="text-muted-foreground">{c.module}</TableCell>
                    <TableCell><StatusPill value={c.priority} /></TableCell>
                    <TableCell><StatusPill value={c.status} /></TableCell>
                    <TableCell className="text-muted-foreground">{c.assignee}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
        <TabsContent value="defects" className="mt-4">
          <Card>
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
                {bugs.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-mono text-xs">{d.id}</TableCell>
                    <TableCell className="font-medium">{d.title}</TableCell>
                    <TableCell><StatusPill value={d.severity} /></TableCell>
                    <TableCell><StatusPill value={d.status} /></TableCell>
                    <TableCell className="text-muted-foreground">{d.assignee}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
