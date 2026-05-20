import { createFileRoute } from "@tanstack/react-router";
import { Upload, Save } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const { user } = useAuth();
  const initials = (user?.name ?? "User").split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile, organization and notification preferences.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your personal information.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-primary text-lg text-primary-foreground">{initials}</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm"><Upload className="h-4 w-4" /> Change avatar</Button>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label>Full name</Label><Input defaultValue={user?.name ?? ""} className="capitalize" /></div>
              <div className="space-y-1.5"><Label>Email</Label><Input defaultValue={user?.email ?? ""} type="email" /></div>
              <div className="space-y-1.5"><Label>Role</Label><Input defaultValue={user?.role ?? ""} className="capitalize" readOnly /></div>
              <div className="space-y-1.5"><Label>Time zone</Label><Input defaultValue="UTC+05:30 Asia/Kolkata" /></div>
            </div>
            <div className="flex justify-end">
              <Button onClick={() => toast.success("Profile saved")}><Save className="h-4 w-4" /> Save changes</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Organization</CardTitle>
            <CardDescription>Company branding</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-border p-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary text-2xl font-bold text-primary-foreground">SRS</div>
              <div>
                <p className="text-sm font-medium">SRS Engineering</p>
                <p className="text-xs text-muted-foreground">Upload your company logo</p>
              </div>
              <Button size="sm" variant="outline"><Upload className="h-4 w-4" /> Upload logo</Button>
            </div>
            <div className="space-y-1.5"><Label>Company name</Label><Input defaultValue="SRS Engineering" /></div>
            <div className="space-y-1.5"><Label>Website</Label><Input defaultValue="https://srs-eng.com" /></div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose what you want to hear about.</CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-border">
          {[
            { t: "Test execution results", d: "Get notified when test runs complete.", on: true },
            { t: "Defect assignments", d: "When a new defect is assigned to you.", on: true },
            { t: "Weekly executive summary", d: "Every Monday at 9:00 in your inbox.", on: false },
            { t: "Client deliverables", d: "Notify when a client downloads a report.", on: true },
          ].map((n) => (
            <div key={n.t} className="flex items-center justify-between py-3">
              <div>
                <div className="text-sm font-medium">{n.t}</div>
                <div className="text-xs text-muted-foreground">{n.d}</div>
              </div>
              <Switch defaultChecked={n.on} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
