"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/use-toast";
import {
  Package,
  Eye,
  X,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  MapPin,
  Phone,
  Mail,
  CreditCard,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function OrdersPage() {
  const { orders, updateOrderStatus, getUserOrders } = useStore();
  const { toast } = useToast();
  const [expandedOrderId, setExpandedOrderId] = useState<string | null>(null);

  const userOrders = getUserOrders(); // Get orders specific to the logged-in user

  const handleCancelOrder = (orderId: string) => {
    updateOrderStatus(orderId, "cancelled");
    toast({
      title: "Order Cancelled",
      description: "Your order has been cancelled successfully.",
    });
  };

  const handleTrackPackage = (orderId: string) => {
    toast({
      title: "Tracking Order",
      description: `Simulating tracking for Order #${orderId}. Real tracking details would appear here.`,
      duration: 3000,
    });
    // In a real app, you'd redirect to a tracking page or show a modal with tracking info
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="h-4 w-4" />;
      case "processing":
        return <Package className="h-4 w-4" />;
      case "shipped":
        return <Truck className="h-4 w-4" />;
      case "delivered":
        return <CheckCircle className="h-4 w-4" />;
      case "cancelled":
        return <X className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "processing":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "shipped":
        return "bg-purple-100 text-purple-800 border-purple-200";
      case "delivered":
        return "bg-green-100 text-green-800 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold text-foreground">My Orders</h1>
        <Link href="/account">
          <Button variant="outline">Back to Account</Button>
        </Link>
      </div>

      {userOrders.length === 0 ? (
        <div className="text-center py-20 morphic-blur rounded-lg p-8">
          <Package className="h-24 w-24 text-muted-foreground mx-auto mb-6 animate-bounce-slow" />
          <h2 className="text-2xl font-bold text-foreground mb-4">
            No Orders Yet
          </h2>
          <p className="text-muted-foreground mb-8">
            You haven't placed any orders yet. Start shopping to see your orders
            here.
          </p>
          <Link href="/shop">
            <Button size="lg" className="btn-hover-lift">
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {userOrders.map((order) => (
            <Card key={order.id} className="morphic-blur animate-fade-in">
              <CardHeader className="pb-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center space-x-4">
                    <CardTitle className="text-xl font-semibold">
                      Order #{order.id}
                    </CardTitle>
                    <Badge className={`${getStatusColor(order.status)} border`}>
                      <div className="flex items-center space-x-1">
                        {getStatusIcon(order.status)}
                        <span>
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                      </div>
                    </Badge>
                  </div>
                  <div className="text-right text-sm">
                    <p className="text-muted-foreground">
                      Placed on:{" "}
                      {order.createdAt.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <p className="font-bold text-lg text-foreground">
                      Total: ETB {order.total.toLocaleString()}
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="pt-4">
                <Separator className="mb-4" />
                <div className="grid md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" /> Shipping
                      Address
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {order.shippingAddress.name}
                      <br />
                      {order.shippingAddress.address}
                      <br />
                      {order.shippingAddress.city},{" "}
                      {order.shippingAddress.region}
                      <br />
                      Phone: {order.shippingAddress.phone}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <CreditCard className="h-4 w-4 text-primary" /> Payment
                      Details
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Method:{" "}
                      {order.paymentMethod.charAt(0).toUpperCase() +
                        order.paymentMethod.slice(1)}
                      <br />
                      Status:{" "}
                      {order.paymentStatus.charAt(0).toUpperCase() +
                        order.paymentStatus.slice(1)}
                      <br />
                      {order.transactionId &&
                        `Transaction ID: ${order.transactionId}`}
                    </p>
                  </div>
                </div>

                {expandedOrderId === order.id && (
                  <div className="border-t pt-4 mt-4">
                    <h4 className="font-medium text-foreground mb-3 flex items-center gap-2">
                      <Package className="h-4 w-4 text-primary" /> Order Items
                    </h4>
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center space-x-4 p-3 bg-muted/20 rounded-lg"
                        >
                          <Image
                            src={
                              item.image ||
                              "/placeholder.svg?height=60&width=60&query=product thumbnail"
                            }
                            alt={item.name}
                            width={60}
                            height={60}
                            className="rounded object-cover"
                          />
                          <div className="flex-1">
                            <h5 className="font-medium text-foreground">
                              {item.name}
                            </h5>
                            <p className="text-sm text-muted-foreground">
                              {item.category}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Quantity: {item.quantity}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-foreground">
                              ETB{" "}
                              {(item.price * item.quantity).toLocaleString()}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              ETB {item.price.toLocaleString()} each
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap justify-between items-center mt-4 pt-4 border-t gap-2">
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        setExpandedOrderId(
                          expandedOrderId === order.id ? null : order.id
                        )
                      }
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      {expandedOrderId === order.id
                        ? "Hide Details"
                        : "View Details"}
                    </Button>

                    {order.status === "pending" && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCancelOrder(order.id)}
                        className="text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel Order
                      </Button>
                    )}
                  </div>

                  <div className="flex space-x-2">
                    {(order.status === "shipped" ||
                      order.status === "delivered") && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleTrackPackage(order.id)}
                      >
                        <Truck className="h-4 w-4 mr-2" />
                        Track Package
                      </Button>
                    )}

                    <Button variant="outline" size="sm">
                      Reorder
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
