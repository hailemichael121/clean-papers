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
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  Download,
  TrendingUp,
  DollarSign,
  Package,
  Users,
  ShoppingCart,
  BarChart3,
} from "lucide-react";
import { PieChart, Pie, Cell } from "recharts";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { DatePickerWithRange } from "@/components/ui/date-range-picker";
import {
  exportProducts,
  exportOrders,
  exportCustomers,
  exportInventory,
} from "@/lib/export";
import { toast } from "@/components/ui/use-toast";
import { Filter } from "lucide-react";

const salesReportData = [
  { month: "Jan", revenue: 45000, orders: 120, customers: 89 },
  { month: "Feb", revenue: 52000, orders: 145, customers: 102 },
  { month: "Mar", revenue: 48000, orders: 132, customers: 95 },
  { month: "Apr", revenue: 61000, orders: 168, customers: 118 },
  { month: "May", revenue: 55000, orders: 151, customers: 108 },
  { month: "Jun", revenue: 67000, orders: 189, customers: 134 },
];

const productPerformanceData = [
  { name: "A4 Paper", sales: 4000, revenue: 120000 },
  { name: "Art Paper", sales: 3000, revenue: 95000 },
  { name: "Notebooks", sales: 2000, revenue: 45000 },
  { name: "Envelopes", sales: 1500, revenue: 32000 },
  { name: "Specialty Paper", sales: 1000, revenue: 28000 },
];

const customerSegmentData = [
  { name: "B2B", value: 45, color: "#0088FE" },
  { name: "Individual", value: 35, color: "#00C49F" },
  { name: "Educational", value: 15, color: "#FFBB28" },
  { name: "Government", value: 5, color: "#FF8042" },
];

export default function ReportsPage() {
  const [dateRange, setDateRange] = useState<any>(null);
  const [reportType, setReportType] = useState("sales");
  const [exportFormat, setExportFormat] = useState<"csv" | "excel" | "pdf">(
    "csv"
  );

  const handleExport = (dataType: string) => {
    const mockData = {
      products: [
        {
          name: "A4 Paper",
          category: "Office",
          price: 250,
          stock: 500,
          status: "active",
        },
        {
          name: "Art Paper",
          category: "Art",
          price: 450,
          stock: 200,
          status: "active",
        },
      ],
      orders: [
        {
          id: "001",
          shippingAddress: { name: "John Doe" },
          total: 1500,
          status: "delivered",
          createdAt: new Date(),
        },
        {
          id: "002",
          shippingAddress: { name: "Jane Smith" },
          total: 2300,
          status: "shipped",
          createdAt: new Date(),
        },
      ],
      customers: [
        {
          name: "John Doe",
          email: "john@example.com",
          phone: "+251911123456",
          totalOrders: 5,
          totalSpent: 12000,
          status: "active",
        },
        {
          name: "Jane Smith",
          email: "jane@example.com",
          phone: "+251922334455",
          totalOrders: 3,
          totalSpent: 8500,
          status: "active",
        },
      ],
      inventory: [
        {
          name: "A4 Paper",
          category: "Office",
          currentStock: 500,
          minStock: 100,
          maxStock: 1000,
          unitCost: 200,
          totalValue: 100000,
          status: "in-stock",
        },
        {
          name: "Art Paper",
          category: "Art",
          currentStock: 200,
          minStock: 50,
          maxStock: 500,
          unitCost: 350,
          totalValue: 70000,
          status: "in-stock",
        },
      ],
    };

    switch (dataType) {
      case "products":
        exportProducts(mockData.products, exportFormat);
        break;
      case "orders":
        exportOrders(mockData.orders, exportFormat);
        break;
      case "customers":
        exportCustomers(mockData.customers, exportFormat);
        break;
      case "inventory":
        exportInventory(mockData.inventory, exportFormat);
        break;
    }

    toast({
      title: "Export Started",
      description: `${dataType} report is being exported as ${exportFormat.toUpperCase()}.`,
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            Reports & Analytics
          </h2>
          <p className="text-muted-foreground">
            Generate detailed reports and export your business data.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={exportFormat}
            onValueChange={(value: "csv" | "excel" | "pdf") =>
              setExportFormat(value)
            }
          >
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="csv">CSV</SelectItem>
              <SelectItem value="excel">Excel</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Quick Export Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => handleExport("products")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Products Report
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">573</div>
            <p className="text-xs text-muted-foreground">
              <Download className="inline h-3 w-3 mr-1" />
              Click to export
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => handleExport("orders")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orders Report</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,208</div>
            <p className="text-xs text-muted-foreground">
              <Download className="inline h-3 w-3 mr-1" />
              Click to export
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => handleExport("customers")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Customers Report
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">891</div>
            <p className="text-xs text-muted-foreground">
              <Download className="inline h-3 w-3 mr-1" />
              Click to export
            </p>
          </CardContent>
        </Card>

        <Card
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => handleExport("inventory")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Inventory Report
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ETB 2.4M</div>
            <p className="text-xs text-muted-foreground">
              <Download className="inline h-3 w-3 mr-1" />
              Click to export
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sales" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="sales">Sales Reports</TabsTrigger>
          <TabsTrigger value="products">Product Reports</TabsTrigger>
          <TabsTrigger value="customers">Customer Reports</TabsTrigger>
          <TabsTrigger value="financial">Financial Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="h-5 w-5" />
                Report Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <Label>Date Range</Label>
                  <DatePickerWithRange
                    date={dateRange}
                    setDate={setDateRange}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Report Type</Label>
                  <Select value={reportType} onValueChange={setReportType}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">Sales Summary</SelectItem>
                      <SelectItem value="detailed">Detailed Sales</SelectItem>
                      <SelectItem value="trends">Sales Trends</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button>Generate Report</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sales Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Sales Performance</CardTitle>
              <CardDescription>
                Monthly sales revenue and order trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={salesReportData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#8884d8"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="orders"
                    stroke="#82ca9d"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sales Summary Table */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Sales Summary</CardTitle>
                <CardDescription>
                  Detailed breakdown of sales performance
                </CardDescription>
              </div>
              <Button variant="outline" onClick={() => handleExport("orders")}>
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead>Revenue</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Avg Order Value</TableHead>
                    <TableHead>Growth</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {salesReportData.map((row, index) => (
                    <TableRow key={row.month}>
                      <TableCell className="font-medium">{row.month}</TableCell>
                      <TableCell>ETB {row.revenue.toLocaleString()}</TableCell>
                      <TableCell>{row.orders}</TableCell>
                      <TableCell>
                        ETB{" "}
                        {Math.round(row.revenue / row.orders).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            index > 0 &&
                            row.revenue > salesReportData[index - 1].revenue
                              ? "default"
                              : "secondary"
                          }
                        >
                          {index > 0
                            ? `${(
                                ((row.revenue -
                                  salesReportData[index - 1].revenue) /
                                  salesReportData[index - 1].revenue) *
                                100
                              ).toFixed(1)}%`
                            : "N/A"}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Product Performance Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Product Performance</CardTitle>
                <CardDescription>Sales by product category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={productPerformanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Top Products */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Top Products</CardTitle>
                  <CardDescription>Best performing products</CardDescription>
                </div>
                <Button
                  variant="outline"
                  onClick={() => handleExport("products")}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {productPerformanceData.map((product, index) => (
                    <div
                      key={product.name}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {product.sales} units sold
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          ETB {product.revenue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Customer Segments */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Segments</CardTitle>
                <CardDescription>Customer distribution by type</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={customerSegmentData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({
                        name,
                        percent,
                      }: {
                        name: string;
                        percent: number;
                      }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {customerSegmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Customer Metrics</CardTitle>
                <CardDescription>
                  Key customer performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Customers</span>
                    <span className="text-2xl font-bold">2,350</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Active Customers
                    </span>
                    <span className="text-2xl font-bold">1,890</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Customer Retention
                    </span>
                    <span className="text-2xl font-bold">85%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      Avg. Order Value
                    </span>
                    <span className="text-2xl font-bold">ETB 1,250</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Total Revenue
                </CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">ETB 420,000</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Profit Margin
                </CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">32.5%</div>
                <p className="text-xs text-muted-foreground">
                  +2.1% from last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  Operating Costs
                </CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">ETB 283,500</div>
                <p className="text-xs text-muted-foreground">
                  +5.2% from last month
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
