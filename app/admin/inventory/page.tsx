"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  Package,
  Plus,
  Minus,
  Search,
  TrendingUp,
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unitCost: number;
  totalValue: number;
  lastRestocked: Date;
  supplier: string;
  location: string;
  status: "in-stock" | "low-stock" | "out-of-stock" | "overstocked";
}

const mockInventory: InventoryItem[] = [
  {
    id: "1",
    name: "Premium A4 Paper",
    category: "Office Paper",
    currentStock: 500,
    minStock: 100,
    maxStock: 1000,
    unitCost: 200,
    totalValue: 100000,
    lastRestocked: new Date("2024-01-15"),
    supplier: "Paper Mills Ethiopia",
    location: "Warehouse A",
    status: "in-stock",
  },
  {
    id: "2",
    name: "Art Paper Textured",
    category: "Art Paper",
    currentStock: 50,
    minStock: 100,
    maxStock: 500,
    unitCost: 350,
    totalValue: 17500,
    lastRestocked: new Date("2024-01-10"),
    supplier: "Creative Supplies Ltd",
    location: "Warehouse B",
    status: "low-stock",
  },
  {
    id: "3",
    name: "Fine Art Paper",
    category: "Art Paper",
    currentStock: 0,
    minStock: 50,
    maxStock: 300,
    unitCost: 500,
    totalValue: 0,
    lastRestocked: new Date("2024-01-05"),
    supplier: "Premium Papers Inc",
    location: "Warehouse B",
    status: "out-of-stock",
  },
];

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventory);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [adjustmentQuantity, setAdjustmentQuantity] = useState(0);
  const [adjustmentType, setAdjustmentType] = useState<"add" | "remove">("add");

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalValue = inventory.reduce((sum, item) => sum + item.totalValue, 0);
  const lowStockItems = inventory.filter(
    (item) => item.status === "low-stock" || item.status === "out-of-stock"
  ).length;
  const totalItems = inventory.reduce(
    (sum, item) => sum + item.currentStock,
    0
  );

  const handleStockAdjustment = () => {
    if (!selectedItem) return;

    const newStock =
      adjustmentType === "add"
        ? selectedItem.currentStock + adjustmentQuantity
        : Math.max(0, selectedItem.currentStock - adjustmentQuantity);

    // Explicitly type the newStatus variable to match the InventoryItem status type
    const newStatus: "in-stock" | "low-stock" | "out-of-stock" | "overstocked" =
      newStock === 0
        ? "out-of-stock"
        : newStock < selectedItem.minStock
        ? "low-stock"
        : newStock > selectedItem.maxStock
        ? "overstocked"
        : "in-stock";

    const updatedInventory = inventory.map((item) =>
      item.id === selectedItem.id
        ? {
            ...item,
            currentStock: newStock,
            totalValue: newStock * item.unitCost,
            status: newStatus, // Now properly typed
            lastRestocked:
              adjustmentType === "add" ? new Date() : item.lastRestocked,
          }
        : item
    );

    setInventory(updatedInventory);
    setSelectedItem(null);
    setAdjustmentQuantity(0);

    toast({
      title: "Stock Updated",
      description: `${selectedItem.name} stock has been ${
        adjustmentType === "add" ? "increased" : "decreased"
      } by ${adjustmentQuantity} units.`,
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "low-stock":
      case "out-of-stock":
        return <AlertTriangle className="h-4 w-4" />;
      case "overstocked":
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "in-stock":
        return "default";
      case "low-stock":
        return "secondary";
      case "out-of-stock":
        return "destructive";
      case "overstocked":
        return "outline";
      default:
        return "secondary";
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Inventory Management
          </h2>
          <p className="text-muted-foreground">
            Track and manage your product inventory levels.
          </p>
        </div>
      </div>

      {/* Inventory Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ETB {totalValue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              +20.1% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Items</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalItems.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all products</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Low Stock Alerts
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{lowStockItems}</div>
            <p className="text-xs text-muted-foreground">
              Items need restocking
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Product Lines</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventory.length}</div>
            <p className="text-xs text-muted-foreground">Active products</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search inventory..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="low-stock">Low Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                <SelectItem value="overstocked">Overstocked</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Inventory Items ({filteredInventory.length})</CardTitle>
          <CardDescription>
            Current stock levels and inventory details.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Current Stock</TableHead>
                <TableHead>Min/Max</TableHead>
                <TableHead>Unit Cost</TableHead>
                <TableHead>Total Value</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Restocked</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">
                    <div>
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {item.category}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-lg font-semibold">
                      {item.currentStock}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <div>Min: {item.minStock}</div>
                      <div>Max: {item.maxStock}</div>
                    </div>
                  </TableCell>
                  <TableCell>ETB {item.unitCost.toLocaleString()}</TableCell>
                  <TableCell>ETB {item.totalValue.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(item.status)}>
                      {getStatusIcon(item.status)}
                      <span className="ml-1">{item.status}</span>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {item.lastRestocked.toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedItem(item)}
                        >
                          Adjust Stock
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>
                            Adjust Stock - {selectedItem?.name}
                          </DialogTitle>
                          <DialogDescription>
                            Add or remove stock for this item.
                          </DialogDescription>
                        </DialogHeader>
                        {selectedItem && (
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label className="text-right">
                                Current Stock
                              </Label>
                              <div className="col-span-3 text-lg font-semibold">
                                {selectedItem.currentStock} units
                              </div>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label className="text-right">Action</Label>
                              <Select
                                value={adjustmentType}
                                onValueChange={(value: "add" | "remove") =>
                                  setAdjustmentType(value)
                                }
                              >
                                <SelectTrigger className="col-span-3">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="add">Add Stock</SelectItem>
                                  <SelectItem value="remove">
                                    Remove Stock
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label htmlFor="quantity" className="text-right">
                                Quantity
                              </Label>
                              <Input
                                id="quantity"
                                type="number"
                                value={adjustmentQuantity}
                                onChange={(e) =>
                                  setAdjustmentQuantity(Number(e.target.value))
                                }
                                className="col-span-3"
                                min="0"
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <Label className="text-right">New Stock</Label>
                              <div className="col-span-3 text-lg font-semibold">
                                {adjustmentType === "add"
                                  ? selectedItem.currentStock +
                                    adjustmentQuantity
                                  : Math.max(
                                      0,
                                      selectedItem.currentStock -
                                        adjustmentQuantity
                                    )}{" "}
                                units
                              </div>
                            </div>
                          </div>
                        )}
                        <DialogFooter>
                          <Button onClick={handleStockAdjustment}>
                            {adjustmentType === "add" ? (
                              <Plus className="mr-2 h-4 w-4" />
                            ) : (
                              <Minus className="mr-2 h-4 w-4" />
                            )}
                            {adjustmentType === "add"
                              ? "Add Stock"
                              : "Remove Stock"}
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
