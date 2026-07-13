import { useState } from "react";
import {
  useListComplianceTasks,
  useCreateComplianceTask,
  useUpdateComplianceTask,
  useDeleteComplianceTask,
  useExplainComplianceTerm,
  getListComplianceTasksQueryKey,
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import AppLayout from "@/components/app-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Check } from "lucide-react";
import type { ComplianceTaskType } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export default function Compliance() {
  const { data: tasks, isLoading } = useListComplianceTasks();
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListComplianceTasksQueryKey() });
  const { toast } = useToast();
  const createTask = useCreateComplianceTask({ mutation: { onSuccess: invalidate } });
  const updateTask = useUpdateComplianceTask({ mutation: { onSuccess: invalidate } });
  const deleteTask = useDeleteComplianceTask({
    mutation: {
      onSuccess: () => { invalidate(); toast({ title: "Task deleted." }); },
      onError: () => toast({ title: "Failed to delete — please try again.", variant: "destructive" }),
    },
  });

  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [type, setType] = useState<ComplianceTaskType>("GST");

  const [term, setTerm] = useState("");
  const [explainOpen, setExplainOpen] = useState(false);
  const explainTerm = useExplainComplianceTerm();

  const handleSubmit = () => {
    if (!title || !dueDate) {
      toast({ title: "Title and due date are required", variant: "destructive" });
      return;
    }
    createTask.mutate(
      { data: { title, dueDate, type } },
      { onSuccess: () => { setOpen(false); setTitle(""); setDueDate(""); } },
    );
  };

  const handleExplain = () => {
    if (!term.trim()) return;
    explainTerm.mutate({ data: { term } });
  };

  const pending = tasks?.filter((t) => t.status === "pending") ?? [];
  const completed = tasks?.filter((t) => t.status === "completed") ?? [];

  return (
    <AppLayout>
      <div className="space-y-6 max-w-4xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Compliance</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Track GST and regulatory deadlines.
            </p>
          </div>
          <div className="flex gap-2">
            <Dialog open={explainOpen} onOpenChange={setExplainOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">Ask about a term</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Explain a compliance term</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="e.g. GSTR-3B" />
                  <Button onClick={handleExplain} disabled={explainTerm.isPending}>
                    {explainTerm.isPending ? "Explaining..." : "Explain"}
                  </Button>
                  {explainTerm.data && (
                    <p className="text-sm text-muted-foreground border-l-2 border-primary pl-3">
                      {explainTerm.data.explanation}
                    </p>
                  )}
                </div>
              </DialogContent>
            </Dialog>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button><Plus className="h-4 w-4 mr-2" /> Add Task</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader><DialogTitle>Add Compliance Task</DialogTitle></DialogHeader>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label>Title</Label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. File GSTR-1" />
                  </div>
                  <div className="space-y-1">
                    <Label>Due Date</Label>
                    <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Type</Label>
                    <Select value={type} onValueChange={(v) => setType(v as ComplianceTaskType)}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GST">GST</SelectItem>
                        <SelectItem value="Tax">Tax</SelectItem>
                        <SelectItem value="Registration">Registration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleSubmit} disabled={createTask.isPending}>Save</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Pending ({pending.length})</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
            {!isLoading && pending.length === 0 && <p className="text-sm text-muted-foreground">Nothing pending.</p>}
            {pending.map((task) => (
              <div key={task.id} className="flex items-center justify-between border rounded-md px-3 py-2">
                <div>
                  <div className="text-sm font-medium">{task.title}</div>
                  <div className="text-xs text-muted-foreground">
                    Due {new Date(task.dueDate).toLocaleDateString("en-IN")}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{task.type}</Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => updateTask.mutate({ id: task.id, data: { status: "completed" } })}
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    disabled={deleteTask.isPending}
                    onClick={() => {
                      if (!window.confirm("Delete this task? This cannot be undone.")) return;
                      deleteTask.mutate({ id: task.id });
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Completed ({completed.length})</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {completed.length === 0 && <p className="text-sm text-muted-foreground">No completed tasks yet.</p>}
            {completed.map((task) => (
              <div key={task.id} className="flex items-center justify-between border rounded-md px-3 py-2 opacity-70">
                <div>
                  <div className="text-sm font-medium line-through">{task.title}</div>
                  <div className="text-xs text-muted-foreground">
                    Due {new Date(task.dueDate).toLocaleDateString("en-IN")}
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  disabled={deleteTask.isPending}
                  onClick={() => {
                    if (!window.confirm("Delete this task? This cannot be undone.")) return;
                    deleteTask.mutate({ id: task.id });
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
