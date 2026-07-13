import { useState } from "react";
import {
  useListSchemes,
  useListSchemeTracker,
  useTrackScheme,
  useUpdateSchemeTracker,
  useDeleteSchemeTracker,
  useExplainSchemeMatch,
  getListSchemeTrackerQueryKey,
  getExplainSchemeMatchQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import AppLayout from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Trash2 } from "lucide-react";
import type { Scheme, SchemeTrackerEntryStatus } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export default function Schemes() {
  const { data: schemes, isLoading } = useListSchemes();
  const { data: tracked } = useListSchemeTracker();
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListSchemeTrackerQueryKey() });
  const trackScheme = useTrackScheme({ mutation: { onSuccess: invalidate } });
  const updateTracker = useUpdateSchemeTracker({ mutation: { onSuccess: invalidate } });
  const { toast } = useToast();
  const deleteTracker = useDeleteSchemeTracker({
    mutation: {
      onSuccess: () => { invalidate(); toast({ title: "Scheme removed from tracking." }); },
      onError: () => toast({ title: "Failed to remove — please try again.", variant: "destructive" }),
    },
  });

  const trackedIds = new Set((tracked ?? []).map((t) => t.schemeId));

  return (
    <AppLayout>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold">Government Schemes</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Discover schemes you may be eligible for and track your applications.
          </p>
        </div>

        <Tabs defaultValue="browse">
          <TabsList>
            <TabsTrigger value="browse">Browse Schemes</TabsTrigger>
            <TabsTrigger value="tracked">My Applications ({tracked?.length ?? 0})</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="space-y-3 mt-4">
            {isLoading && <p className="text-sm text-muted-foreground">Loading schemes...</p>}
            {schemes?.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                tracked={trackedIds.has(scheme.id)}
                onTrack={() => trackScheme.mutate({ data: { schemeId: scheme.id } })}
              />
            ))}
          </TabsContent>

          <TabsContent value="tracked" className="space-y-3 mt-4">
            {tracked?.length === 0 && (
              <p className="text-sm text-muted-foreground">
                You haven't tracked any schemes yet. Browse schemes to get started.
              </p>
            )}
            {tracked?.map((entry) => (
              <Card key={entry.id}>
                <CardContent className="pt-6 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-medium">{entry.scheme.name}</div>
                    <div className="text-xs text-muted-foreground">{entry.scheme.issuingBody}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      value={entry.status}
                      onValueChange={(v) =>
                        updateTracker.mutate({ id: entry.id, data: { status: v as SchemeTrackerEntryStatus } })
                      }
                    >
                      <SelectTrigger className="w-36">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="interested">Interested</SelectItem>
                        <SelectItem value="applied">Applied</SelectItem>
                        <SelectItem value="approved">Approved</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="ghost"
                      size="icon"
                      disabled={deleteTracker.isPending}
                      onClick={() => {
                        if (!window.confirm("Remove this scheme from tracking?")) return;
                        deleteTracker.mutate({ id: entry.id });
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

function SchemeCard({
  scheme,
  tracked,
  onTrack,
}: {
  scheme: Scheme;
  tracked: boolean;
  onTrack: () => void;
}) {
  const [explain, setExplain] = useState(false);
  const explainMatch = useExplainSchemeMatch(scheme.id, {
    query: { enabled: explain, queryKey: getExplainSchemeMatchQueryKey(scheme.id) },
  });

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-base">{scheme.name}</CardTitle>
            <p className="text-xs text-muted-foreground mt-1">{scheme.issuingBody}</p>
          </div>
          <Badge variant="outline">{scheme.category}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm">{scheme.description}</p>
        <p className="text-sm font-medium">Benefit: {scheme.benefitAmount}</p>
        {explain && explainMatch.data && (
          <p className="text-sm text-muted-foreground border-l-2 border-primary pl-3">
            {explainMatch.data.explanation}
          </p>
        )}
        <div className="flex items-center gap-2">
          <Button size="sm" onClick={onTrack} disabled={tracked}>
            {tracked ? "Tracking" : "Track this scheme"}
          </Button>
          <Button size="sm" variant="outline" onClick={() => setExplain(true)} disabled={explainMatch.isFetching}>
            Why am I eligible?
          </Button>
          <a
            href={scheme.applicationLink}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-primary underline ml-auto"
          >
            Apply
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
