import { useEffect, useState } from "react";
import {
  useGetProfile,
  useUpsertProfile,
  useListNotifications,
  useMarkNotificationRead,
  useMarkAllNotificationsRead,
  getListNotificationsQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import AppLayout from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function Settings() {
  const { data: profile, isLoading } = useGetProfile();
  const upsertProfile = useUpsertProfile();
  const { data: notifications } = useListNotifications();
  const queryClient = useQueryClient();
  const invalidateNotifs = () =>
    queryClient.invalidateQueries({ queryKey: getListNotificationsQueryKey() });
  const markRead = useMarkNotificationRead({ mutation: { onSuccess: invalidateNotifs } });
  const markAllRead = useMarkAllNotificationsRead({ mutation: { onSuccess: invalidateNotifs } });
  const { toast } = useToast();

  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [state, setState] = useState("");
  const [turnoverRange, setTurnoverRange] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  const [employeeCount, setEmployeeCount] = useState("1");
  const [preferredLanguage, setPreferredLanguage] = useState<"en" | "hi">("en");

  useEffect(() => {
    if (profile) {
      setBusinessName(profile.businessName);
      setIndustry(profile.industry);
      setState(profile.state);
      setTurnoverRange(profile.turnoverRange);
      setGstNumber(profile.gstNumber ?? "");
      setEmployeeCount(String(profile.employeeCount));
      setPreferredLanguage(profile.preferredLanguage);
    }
  }, [profile]);

  const handleSave = () => {
    upsertProfile.mutate(
      {
        data: {
          businessName,
          industry,
          state,
          turnoverRange,
          gstNumber: gstNumber || undefined,
          employeeCount: Number(employeeCount) || 1,
          preferredLanguage,
        },
      },
      {
        onSuccess: () => toast({ title: "Profile updated" }),
        onError: () => toast({ title: "Failed to update profile", variant: "destructive" }),
      },
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage your business profile, language, and notifications.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Business Profile</CardTitle>
            <CardDescription>Update your business details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading ? (
              <p className="text-sm text-muted-foreground">Loading...</p>
            ) : (
              <>
                <div className="space-y-1">
                  <Label>Business Name</Label>
                  <Input value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label>Industry</Label>
                  <Input value={industry} onChange={(e) => setIndustry(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label>State</Label>
                    <Input value={state} onChange={(e) => setState(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Turnover Range</Label>
                    <Input value={turnoverRange} onChange={(e) => setTurnoverRange(e.target.value)} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label>Employees</Label>
                    <Input type="number" value={employeeCount} onChange={(e) => setEmployeeCount(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>GST Number</Label>
                    <Input value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label>Language</Label>
                  <Select value={preferredLanguage} onValueChange={(v) => setPreferredLanguage(v as "en" | "hi")}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleSave} disabled={upsertProfile.isPending}>
                  {upsertProfile.isPending ? "Saving..." : "Save Changes"}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <CardTitle className="text-base">Notifications</CardTitle>
            <Button variant="outline" size="sm" onClick={() => markAllRead.mutate()}>
              Mark all read
            </Button>
          </CardHeader>
          <CardContent className="space-y-2">
            {notifications?.length === 0 && (
              <p className="text-sm text-muted-foreground">No notifications.</p>
            )}
            {notifications?.map((n) => (
              <div
                key={n.id}
                className={cn(
                  "flex items-center justify-between border rounded-md px-3 py-2",
                  !n.read && "bg-muted/50",
                )}
              >
                <div className="flex items-center gap-2">
                  <Badge
                    variant={n.type === "alert" ? "destructive" : "outline"}
                  >
                    {n.type}
                  </Badge>
                  <span className="text-sm">{n.message}</span>
                </div>
                {!n.read && (
                  <Button variant="ghost" size="sm" onClick={() => markRead.mutate({ id: n.id })}>
                    Mark read
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
