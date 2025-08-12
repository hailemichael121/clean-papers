"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Eye, Mail, Phone, MapPin, Calendar, ShoppingBag } from "lucide-react"
import { toast } from "@/components/ui/use-toast"

interface Customer {
  id: string
  name: string
  email: string
  phone: string
  company?: string
  address: string
  city: string
  region: string
  totalOrders: number
  totalSpent: number
  lastOrderDate: Date
  joinDate: Date
  status: "active" | "inactive" | "vip"
  notes: string
}

const mockCustomers: Customer[] = [
  {
    id: "1",
    name: "Abebe Kebede",
    email: "abebe@example.com",
    phone: "+251911123456",
    company: "Kebede Trading",
    address: "Bole Road, House No. 123",
    city: "Addis Ababa",
    region: "Addis Ababa",
    totalOrders: 15,
    totalSpent: 45000,
    lastOrderDate: new Date("2024-01-20"),
    joinDate: new Date("2023-06-15"),
    status: "vip",
    notes: "Regular bulk buyer, prefers A4 paper",
  },
  {
    id: "2",
    name: "Tigist Haile",
    email: "tigist@artschool.edu.et",
    phone: "+251922334455",
    company: "Art School Ethiopia",
    address: "Piazza, Near Red Terror Museum",
    city: "Addis Ababa",
    region: "Addis Ababa",
    totalOrders: 8,
    totalSpent: 12000,
    lastOrderDate: new Date("2024-01-18"),
    joinDate: new Date("2023-09-10"),
    status: "active",
    notes: "Art supplies for educational institution",
  },
  {
    id: "3",
    name: "Dawit Tesfaye",
    email: "dawit@gmail.com",
    phone: "+251933445566",
    address: "Kazanchis, Apartment 45",
    city: "Addis Ababa",
    region: "Addis Ababa",
    totalOrders: 3,
    totalSpent: 2500,
    lastOrderDate: new Date("2023-12-15"),
    joinDate: new Date("2023-11-01"),
    status: "inactive",
    notes: "Small office supplies",
  },
]

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.company?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || customer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalCustomers = customers.length
  const activeCustomers = customers.filter((c) => c.status === "active" || c.status === "vip").length
  const vipCustomers = customers.filter((c) => c.status === "vip").length
  const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalSpent, 0)

  const handleSendEmail = (customer: Customer) => {
    toast({
      title: "Email Sent",
      description: `Email sent to ${customer.name} successfully.`,
    })
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "active":
        return "default"
      case "vip":
        return "secondary"
      case "inactive":
        return "outline"
      default:
        return "outline"
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Customers</h2>
          <p className="text-muted-foreground">Manage your customer relationships and communications.</p>
        </div>
      </div>

      {/* Customer Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCustomers}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <ShoppingBag className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCustomers}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">VIP Customers</CardTitle>
            <ShoppingBag className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{vipCustomers}</div>
            <p className="text-xs text-muted-foreground">High-value customers</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Revenue</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">ETB {totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Total customer value</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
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
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="vip">VIP</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Customers ({filteredCustomers.length})</CardTitle>
          <CardDescription>A list of all customers in your system.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Orders</TableHead>
                <TableHead>Total Spent</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Order</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredCustomers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">
                    <div>
                      <div className="font-medium">{customer.name}</div>
                      {customer.company && <div className="text-sm text-muted-foreground">{customer.company}</div>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="h-3 w-3 mr-1" />
                        {customer.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="h-3 w-3 mr-1" />
                        {customer.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <MapPin className="h-3 w-3 mr-1" />
                      {customer.city}, {customer.region}
                    </div>
                  </TableCell>
                  <TableCell>{customer.totalOrders}</TableCell>
                  <TableCell>ETB {customer.totalSpent.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(customer.status)}>{customer.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="h-3 w-3 mr-1" />
                      {customer.lastOrderDate.toLocaleDateString()}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => setSelectedCustomer(customer)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[600px]">
                          <DialogHeader>
                            <DialogTitle>Customer Details - {selectedCustomer?.name}</DialogTitle>
                            <DialogDescription>
                              Complete customer information and interaction history.
                            </DialogDescription>
                          </DialogHeader>
                          {selectedCustomer && (
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Contact Information</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex items-center">
                                      <Mail className="h-4 w-4 mr-2" />
                                      {selectedCustomer.email}
                                    </div>
                                    <div className="flex items-center">
                                      <Phone className="h-4 w-4 mr-2" />
                                      {selectedCustomer.phone}
                                    </div>
                                    <div className="flex items-center">
                                      <MapPin className="h-4 w-4 mr-2" />
                                      {selectedCustomer.address}
                                    </div>
                                    <div className="flex items-center">
                                      <MapPin className="h-4 w-4 mr-2" />
                                      {selectedCustomer.city}, {selectedCustomer.region}
                                    </div>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">Order Statistics</h4>
                                  <div className="space-y-2 text-sm">
                                    <div>Total Orders: {selectedCustomer.totalOrders}</div>
                                    <div>Total Spent: ETB {selectedCustomer.totalSpent.toLocaleString()}</div>
                                    <div>
                                      Average Order: ETB{" "}
                                      {Math.round(
                                        selectedCustomer.totalSpent / selectedCustomer.totalOrders,
                                      ).toLocaleString()}
                                    </div>
                                    <div>Customer Since: {selectedCustomer.joinDate.toLocaleDateString()}</div>
                                    <div>Last Order: {selectedCustomer.lastOrderDate.toLocaleDateString()}</div>
                                  </div>
                                </div>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Notes</h4>
                                <Textarea value={selectedCustomer.notes} readOnly className="min-h-[100px]" />
                              </div>
                              <div className="flex gap-2">
                                <Button onClick={() => handleSendEmail(selectedCustomer)}>
                                  <Mail className="h-4 w-4 mr-2" />
                                  Send Email
                                </Button>
                                <Button variant="outline">
                                  <Phone className="h-4 w-4 mr-2" />
                                  Call Customer
                                </Button>
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
