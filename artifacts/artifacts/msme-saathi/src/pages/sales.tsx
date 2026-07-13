import { useState } from "react";
import {
  useListSales,
  useCreateSale,
  useDeleteSale,
  useGetSalesSummary,
  useGetSalesForecast,
  getListSalesQueryKey,
  getGetSalesSummaryQueryKey,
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
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useToast } from "@/hooks/use-toast";

export default function Sales() {
  const { data: sales, isLoading } = useListSales();
  const { data: summary } = useGetSalesSummary();
  const { data: forecast } = useGetSalesForecast();
  const queryClient = useQueryClient();
  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: getListSalesQueryKey() });
    queryClient.invalidateQueries({ queryKey: getGetSalesSummaryQueryKey() });
  };
  const { toast } = useToast();
  const onDeleteError = () => toast({ title: "Failed to delete — please try again.", variant: "destructive" });
  const createSale = useCreateSale({ mutation: { onSuccess: invalidate } });
  const deleteSale = useDeleteSale({
    mutation: {
      onSuccess: () => { invalidate(); toast({ title: "Sale deleted." }); },
      onError: onDeleteError,
    },
  });

  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [amount, setAmount] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState("");

  const chartData = [
    ...(summary ?? []).map((m) => ({ label: m.month, amount: m.total, kind: "actual" })),
    ...(forecast?.forecast ?? []).map((f) => ({ label: f.date, amount: f.amount, kind: "forecast" })),
  ];

  const handleSubmit = () => {
    if (!category || !amount) {
      toast({ title: "Category and amount are required", variant: "destructive" });
      return;
    }
    createSale.mutate(
      {
        data: {
          date,
          amount: Number(amount) || 0,
          quantity: Number(quantity) || 1,
          category,
        },
      },
      {
        onSuccess: () => {
          setOpen(false);
          setAmount("");
          setCategory("");
          setQuantity("1");
        },
      },
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Sales</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Track sales and see your 30-day forecast.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" /> Record Sale
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Record Sale</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="space-y-1">
                  <Label>Date</Label>
                  <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label>Category</Label>
                  <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="e.g. Retail" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Amount (₹)</Label>
                    <Input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label>Quantity</Label>
                    <Input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSubmit} disabled={createSale.isPending}>
                  Save Sale
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sales Trend &amp; Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="amount" stroke="hsl(158 60% 22%)" strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Not enough data yet for a trend chart.</p>
            )}
            {forecast?.explanation && (
              <p className="text-sm text-muted-foreground mt-3">{forecast.explanation}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Sales</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
            {!isLoading && sales?.length === 0 && (
              <p className="text-sm text-muted-foreground">No sales recorded yet.</p>
            )}
            {!isLoading && sales && sales.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Qty</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sales.map((s) => (
                    <TableRow key={s.id}>
                      <TableCell>{new Date(s.date).toLocaleDateString("en-IN")}</TableCell>
                      <TableCell>{s.category}</TableCell>
                      <TableCell>{s.quantity}</TableCell>
                      <TableCell>₹{s.amount.toLocaleString("en-IN")}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={deleteSale.isPending}
                          onClick={() => {
                            if (!window.confirm("Delete this sale? This cannot be undone.")) return;
                            deleteSale.mutate({ id: s.id });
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
    </AppLayout>
  );
}
