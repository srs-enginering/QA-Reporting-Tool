import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ShieldCheck, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@srs-eng.com");
  const [password, setPassword] = useState("demo1234");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) navigate({ to: "/dashboard" });
  }, [user, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    await login(email, password);
    toast.success("Welcome back!");
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="grid min-h-screen w-full bg-background lg:grid-cols-2">
      {/* Branding panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-primary-foreground lg:flex">
        <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_20%_20%,oklch(0.85_0.18_280/.5),transparent_50%),radial-gradient(circle_at_80%_70%,oklch(0.7_0.18_220/.5),transparent_55%)]" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-foreground/15 backdrop-blur">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <span className="text-lg font-semibold tracking-tight">SRS Engineering</span>
        </div>
        <div className="relative max-w-md space-y-5">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight">
            Ship quality software with confidence.
          </h1>
          <p className="text-primary-foreground/80">
            A unified QA reporting portal for plans, executions, defects and client visibility — built for modern engineering teams.
          </p>
          <div className="flex gap-6 pt-2 text-sm">
            <div><div className="text-2xl font-semibold">99.4%</div><div className="text-primary-foreground/70">Pass rate</div></div>
            <div><div className="text-2xl font-semibold">2.1k</div><div className="text-primary-foreground/70">Tests / week</div></div>
            <div><div className="text-2xl font-semibold">40+</div><div className="text-primary-foreground/70">Clients</div></div>
          </div>
        </div>
        <p className="relative text-xs text-primary-foreground/60">© 2026 SRS Engineering. All rights reserved.</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <Card className="w-full max-w-md border-border/60 shadow-sm">
          <CardContent className="p-8">
            <div className="mb-6 flex items-center gap-2 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="font-semibold">SRS Engineering</span>
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">Sign in to your portal</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Use your work email to access QA dashboards and reports.
            </p>

            <form onSubmit={onSubmit} className="mt-7 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email">Work email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <Label htmlFor="password">Password</Label>
                  <button type="button" className="text-xs text-primary hover:underline">Forgot?</button>
                </div>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign in"}
              </Button>
            </form>

            <div className="mt-6 rounded-md border border-dashed border-border bg-muted/40 p-3 text-xs text-muted-foreground">
              <p className="font-medium text-foreground">Demo accounts</p>
              <p className="mt-1">Use any email + password. Include <code>admin</code>, <code>client</code> or anything else to switch roles.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
