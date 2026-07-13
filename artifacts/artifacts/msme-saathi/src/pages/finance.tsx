import { useState } from "react";
import {
  useListExpenses,
  useCreateExpense,
  useDeleteExpense,
  useListIncome,
  useCreateIncome,
  useDeleteIncome,
  useGetFinanceSummary,
  getListExpensesQueryKey,
  getListIncomeQueryKey,
  getGetFinanceSummaryQueryKey,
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useToast } from "@/hooks/use-toast";

function formatCurrency(n: number) {
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
}

export default function Finance() {
  const { data: expenses, isLoading: loadingExpenses } = useListExpenses();
  const { data: income, isLoading: loadingIncome } = useListIncome();
  const { data: summary } = useGetFinanceSummary();
  const queryClient = useQueryClient();
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: getListExpensesQueryKey() });
    queryClient.invalidateQueries({ queryKey: getListIncomeQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetFinanceSummaryQueryKey() });
  };
  const { toast } = useToast();
  const onDeleteError = () => toast({ title: "Failed to delete — please try again.", variant: "destructive" });
  const createExpense = useCreateExpense({ mutation: { onSuccess: invalidate } });
  const deleteExpense = useDeleteExpense({
    mutation: {
      onSuccess: () => { invalidate(); toast({ title: "Expense deleted." }); },
      onError: onDeleteError,
    },
  });
  const createIncome = useCreateIncome({ mutation: { onSuccess: invalidate } });
  const deleteIncome = useDeleteIncome({
    mutation: {
      onSuccess: () => { invalidate(); toast({ title: "Income entry deleted." }); },
      onError: onDeleteError,
    },
  });

  const [expenseOpen, setExpenseOpen] = useState(false);
  const [incomeOpen, setIncomeOpen] = useState(false);
  const [expForm, setExpForm] = useState({ date: new Date().toISOString().slice(0, 10), category: "", amount: "", description: "" });
  const [incForm, setIncForm] = useState({ date: new Date().toISOString().slice(0, 10), source: "", amount: "", description: "" });

  const submitExpense = () => {
    if (!expForm.category || !expForm.amount) {
      toast({ title: "Category and amount are required", variant: "destructive" });
      return;
    }
    createExpense.mutate(
      { data: { date: expForm.date, category: expForm.category, amount: Number(expForm.amount) || 0, description: expForm.description || undefined } },
      { onSuccess: () => { setExpenseOpen(false); setExpForm({ date: new Date().toISOString().slice(0, 10), category: "", amount: "", description: "" }); } },
    );
  };

  const submitIncome = () => {
    if (!incForm.source || !incForm.amount) {
      toast({ title: "Source and amount are required", variant: "destructive" });
      return;
    }
    createIncome.mutate(
      { data: { date: incForm.date, source: incForm.source, amount: Number(incForm.amount) || 0, description: incForm.description || undefined } },
      { onSuccess: () => { setIncomeOpen(false); setIncForm({ date: new Date().toISOString().slice(0, 10), source: "", amount: "", description: "" }); } },
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-5xl">
        <div>
          <h1 className="text-2xl font-bold">Finance</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track income, expenses, and cash flow.
          </p>
        </div>

        {summary && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium">Total Income</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-bold">{formatCurrency(summary.totalIncome)}</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium">Total Expenses</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-bold">{formatCurrency(summary.totalExpenses)}</CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-muted-foreground font-medium">Net Profit</CardTitle>
              </CardHeader>
              <CardContent className={`text-2xl font-bold ${summary.netProfit >= 0 ? "text-primary" : "text-destructive"}`}>
                {formatCurrency(summary.netProfit)}
              </CardContent>
            </Card>
          </div>
        )}

        {summary && summary.cashFlow.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Cash Flow by Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={summary.cashFlow}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Bar dataKey="income" fill="hsl(158 60% 22%)" />
                    <Bar dataKey="expenses" fill="hsl(36 80% 55%)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Income</CardTitle>
              <Dialog open={incomeOpen} onOpenChange={setIncomeOpen}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add Income</DialogTitle></DialogHeader>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <Label>Date</Label>
                      <Input type="date" value={incForm.date} onChange={(e) => setIncForm({ ...incForm, date: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <Label>Source</Label>
                      <Input value={incForm.source} onChange={(e) => setIncForm({ ...incForm, source: e.target.value })} placeholder="e.g. Product Sales" />
                    </div>
                    <div className="space-y-1">
                      <Label>Amount (₹)</Label>
                      <Input type="number" value={incForm.amount} onChange={(e) => setIncForm({ ...incForm, amount: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <Label>Description (optional)</Label>
                      <Input value={incForm.description} onChange={(e) => setIncForm({ ...incForm, description: e.target.value })} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={submitIncome} disabled={createIncome.isPending}>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {loadingIncome && <p className="text-sm text-muted-foreground">Loading...</p>}
              {!loadingIncome && income?.length === 0 && <p className="text-sm text-muted-foreground">No income recorded yet.</p>}
              {!loadingIncome && income && income.length > 0 && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {income.map((i) => (
                      <TableRow key={i.id}>
                        <TableCell>{new Date(i.date).toLocaleDateString("en-IN")}</TableCell>
                        <TableCell>{i.source}</TableCell>
                        <TableCell>{formatCurrency(i.amount)}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={deleteIncome.isPending}
                            onClick={() => {
                              if (!window.confirm("Delete this income entry? This cannot be undone.")) return;
                              deleteIncome.mutate({ id: i.id });
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle className="text-base">Expenses</CardTitle>
              <Dialog open={expenseOpen} onOpenChange={setExpenseOpen}>
                <DialogTrigger asChild>
                  <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader><DialogTitle>Add Expense</DialogTitle></DialogHeader>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <Label>Date</Label>
                      <Input type="date" value={expForm.date} onChange={(e) => setExpForm({ ...expForm, date: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <Label>Category</Label>
                      <Input value={expForm.category} onChange={(e) => setExpForm({ ...expForm, category: e.target.value })} placeholder="e.g. Rent" />
                    </div>
                    <div className="space-y-1">
                      <Label>Amount (₹)</Label>
                      <Input type="number" value={expForm.amount} onChange={(e) => setExpForm({ ...expForm, amount: e.target.value })} />
                    </div>
                    <div className="space-y-1">
                      <Label>Description (optional)</Label>
                      <Input value={expForm.description} onChange={(e) => setExpForm({ ...expForm, description: e.target.value })} />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={submitExpense} disabled={createExpense.isPending}>Save</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              {loadingExpenses && <p className="text-sm text-muted-foreground">Loading...</p>}
              {!loadingExpenses && expenses?.length === 0 && <p className="text-sm text-muted-foreground">No expenses recorded yet.</p>}
              {!loadingExpenses && expenses && expenses.length > 0 && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {expenses.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell>{new Date(e.date).toLocaleDateString("en-IN")}</TableCell>
                        <TableCell>{e.category}</TableCell>
                        <TableCell>{formatCurrency(e.amount)}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={deleteExpense.isPending}
                            onClick={() => {
                              if (!window.confirm("Delete this expense? This cannot be undone.")) return;
                              deleteExpense.mutate({ id: e.id });
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
