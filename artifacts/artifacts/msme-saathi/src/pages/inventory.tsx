import { useState } from "react";
import {
  useListProducts,
  useCreateProduct,
  useUpdateProduct,
  useDeleteProduct,
  getListProductsQueryKey,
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
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2, Pencil } from "lucide-react";
import type { Product } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const emptyForm = {
  name: "",
  category: "",
  sku: "",
  currentStock: "0",
  reorderThreshold: "0",
  unitPrice: "0",
  unitCost: "0",
};

export default function Inventory() {
  const { data: products, isLoading } = useListProducts();
  const queryClient = useQueryClient();
  const invalidate = () => queryClient.invalidateQueries({ queryKey: getListProductsQueryKey() });
  const { toast } = useToast();
  const onDeleteError = () => toast({ title: "Failed to delete — please try again.", variant: "destructive" });
  const createProduct = useCreateProduct({ mutation: { onSuccess: invalidate } });
  const updateProduct = useUpdateProduct({ mutation: { onSuccess: invalidate } });
  const deleteProduct = useDeleteProduct({
    mutation: {
      onSuccess: () => { invalidate(); toast({ title: "Product deleted." }); },
      onError: onDeleteError,
    },
  });

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name,
      category: p.category,
      sku: p.sku,
      currentStock: String(p.currentStock),
      reorderThreshold: String(p.reorderThreshold),
      unitPrice: String(p.unitPrice),
      unitCost: String(p.unitCost),
    });
    setOpen(true);
  };

  const handleSubmit = () => {
    const payload = {
      name: form.name,
      category: form.category,
      sku: form.sku,
      currentStock: Number(form.currentStock) || 0,
      reorderThreshold: Number(form.reorderThreshold) || 0,
      unitPrice: Number(form.unitPrice) || 0,
      unitCost: Number(form.unitCost) || 0,
    };
    if (!payload.name || !payload.sku) {
      toast({ title: "Name and SKU are required", variant: "destructive" });
      return;
    }
    if (editing) {
      updateProduct.mutate(
        { id: editing.id, data: payload },
        { onSuccess: () => setOpen(false) },
      );
    } else {
      createProduct.mutate({ data: payload }, { onSuccess: () => setOpen(false) });
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6 max-w-5xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Inventory</h1>
            <p className="text-muted-foreground text-sm mt-1">
              Track your products and stock levels.
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4 mr-2" /> Add Product
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit Product" : "Add Product"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Name</Label>
                    <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div className="space-y-1">
                    <Label>Category</Label>
                    <Input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-1">
                  <Label>SKU</Label>
                  <Input value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Current Stock</Label>
                    <Input type="number" value={form.currentStock} onChange={(e) => setForm({ ...form, currentStock: e.target.value })} />
                  </div>
                  <div className="space-y-1">
                    <Label>Reorder Threshold</Label>
                    <Input type="number" value={form.reorderThreshold} onChange={(e) => setForm({ ...form, reorderThreshold: e.target.value })} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Unit Price (₹)</Label>
                    <Input type="number" value={form.unitPrice} onChange={(e) => setForm({ ...form, unitPrice: e.target.value })} />
                  </div>
                  <div className="space-y-1">
                    <Label>Unit Cost (₹)</Label>
                    <Input type="number" value={form.unitCost} onChange={(e) => setForm({ ...form, unitCost: e.target.value })} />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSubmit} disabled={createProduct.isPending || updateProduct.isPending}>
                  {editing ? "Save Changes" : "Add Product"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">All Products</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && <p className="text-sm text-muted-foreground">Loading...</p>}
            {!isLoading && products?.length === 0 && (
              <p className="text-sm text-muted-foreground">No products yet. Add your first one.</p>
            )}
            {!isLoading && products && products.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell>{p.sku}</TableCell>
                      <TableCell>{p.category}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {p.currentStock}
                          {p.currentStock <= p.reorderThreshold && (
                            <Badge variant="destructive">Low</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>₹{p.unitPrice}</TableCell>
                      <TableCell className="text-right space-x-1">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(p)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={deleteProduct.isPending}
                          onClick={() => {
                            if (!window.confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
                            deleteProduct.mutate({ id: p.id });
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
