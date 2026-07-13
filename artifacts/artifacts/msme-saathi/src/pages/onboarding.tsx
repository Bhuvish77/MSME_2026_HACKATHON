import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useGetProfile, useUpsertProfile } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const TURNOVER_RANGES = ["Under 10 Lakh", "10L - 1 Cr", "1 Cr - 5 Cr", "Above 5 Cr"];
const STATES = [
  "Andhra Pradesh", "Bihar", "Delhi", "Gujarat", "Karnataka", "Kerala",
  "Madhya Pradesh", "Maharashtra", "Punjab", "Rajasthan", "Tamil Nadu",
  "Telangana", "Uttar Pradesh", "West Bengal",
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { data: profile, isLoading } = useGetProfile();
  const upsertProfile = useUpsertProfile();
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
      setLocation("/app");
    }
  }, [profile, setLocation]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName || !industry || !state || !turnoverRange) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }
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
        onSuccess: () => {
          toast({ title: "Welcome to MSME Saathi!" });
          setLocation("/app");
        },
        onError: () => {
          toast({ title: "Something went wrong", variant: "destructive" });
        },
      },
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-10">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Tell us about your business</CardTitle>
          <CardDescription>
            This helps MSME Saathi personalize insights, schemes, and compliance reminders for
            you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Sharma Textiles"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry *</Label>
              <Input
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. Textile Manufacturing"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>State *</Label>
                <Select value={state} onValueChange={setState}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATES.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Annual Turnover *</Label>
                <Select value={turnoverRange} onValueChange={setTurnoverRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    {TURNOVER_RANGES.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="employeeCount">Number of Employees</Label>
                <Input
                  id="employeeCount"
                  type="number"
                  min="0"
                  value={employeeCount}
                  onChange={(e) => setEmployeeCount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gstNumber">GST Number (optional)</Label>
                <Input
                  id="gstNumber"
                  value={gstNumber}
                  onChange={(e) => setGstNumber(e.target.value)}
                  placeholder="22AAAAA0000A1Z5"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Preferred Language</Label>
              <Select
                value={preferredLanguage}
                onValueChange={(v) => setPreferredLanguage(v as "en" | "hi")}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={upsertProfile.isPending}>
              {upsertProfile.isPending ? "Saving..." : "Get Started"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
