"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/use-toast";
import { processPayment, PAYMENT_METHODS } from "@/lib/payments";
import {
  CreditCard,
  Truck,
  Shield,
  MapPin,
  Phone,
  Mail,
  User,
  Loader2,
} from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart, addOrder, user, isAuthenticated } =
    useStore();
  const { toast } = useToast();

  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    // Personal Info
    firstName: user?.name?.split(" ")[0] || "",
    lastName: user?.name?.split(" ")[1] || "",
    email: user?.email || "",
    phone: user?.phone || "",

    // Shipping Address
    address: "",
    city: "Addis Ababa",
    region: "Addis Ababa",
    postalCode: "", // Ethiopia doesn't use postal codes widely, but keep for flexibility

    // Payment
    paymentMethod: "telebirr",

    // Additional
    notes: "",
    newsletter: false,
    terms: false,
  });

  const total = getCartTotal();
  const shipping = total > 5000 ? 0 : 200; // Free shipping over ETB 5000
  const taxRate = 0.15; // 15% VAT
  const tax = Math.round(total * taxRate);
  const finalTotal = total + shipping + tax;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.terms) {
      toast({
        title: "Terms Required",
        description: "Please accept the terms and conditions to continue.",
        variant: "destructive",
      });
      return;
    }

    if (!isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to complete your order.",
        variant: "destructive",
      });
      router.push("/auth");
      return;
    }

    setIsProcessing(true);

    try {
      // Simulate payment processing
      const paymentResult = await processPayment(
        formData.paymentMethod,
        finalTotal,
        {
          orderId: `ORD-${Date.now()}`,
          customerEmail: formData.email,
          items: cart,
        }
      );

      if (paymentResult.success) {
        // Create order
        const order = {
          id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          userId: user?.id || "guest", // Use actual user ID
          items: cart,
          total: finalTotal,
          status: "pending" as const,
          createdAt: new Date(),
          shippingAddress: {
            name: `${formData.firstName} ${formData.lastName}`,
            phone: formData.phone,
            address: formData.address,
            city: formData.city,
            region: formData.region,
          },
          paymentMethod: formData.paymentMethod,
          paymentStatus: "completed" as const,
          transactionId: paymentResult.transactionId,
        };

        addOrder(order);
        clearCart();

        toast({
          title: "Order Placed Successfully!",
          description: `Payment processed. Transaction ID: ${paymentResult.transactionId}`,
        });

        router.push("/account/orders");
      } else {
        toast({
          title: "Payment Failed",
          description:
            paymentResult.error ||
            "Please try again or use a different payment method.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast({
        title: "Error",
        description: "Something went wrong during checkout. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    // Redirect to cart if it's empty
    router.push("/cart");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-4xl font-bold text-center mb-8 animate-fade-in">
        Checkout
      </h1>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <Card className="morphic-blur animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <User className="h-6 w-6 text-primary" /> Personal Information
                </CardTitle>
                <CardDescription>
                  Provide your contact details for the order.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                    placeholder="+251 9XX XXX XXX"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Shipping Address */}
            <Card className="morphic-blur animate-fade-in delay-100">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" /> Shipping Address
                </CardTitle>
                <CardDescription>
                  Where should we deliver your order?
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Street Address *</Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    className="mt-1 min-h-[80px]"
                    placeholder="House number, street name, building, etc."
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="region">Region *</Label>
                    <Input
                      id="region"
                      name="region"
                      value={formData.region}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card className="morphic-blur animate-fade-in delay-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <CreditCard className="h-6 w-6 text-primary" /> Payment Method
                </CardTitle>
                <CardDescription>
                  Choose your preferred payment option.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value) =>
                    setFormData((prev) => ({ ...prev, paymentMethod: value }))
                  }
                  className="space-y-4"
                >
                  {PAYMENT_METHODS.filter((method) => method.available).map(
                    (method) => (
                      <Label
                        key={method.id}
                        htmlFor={method.id}
                        className="flex items-center space-x-3 p-4 border rounded-lg cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">{method.icon}</span>
                          <div>
                            <span className="font-medium">{method.name}</span>
                            <p className="text-sm text-muted-foreground">
                              {method.description}
                            </p>
                          </div>
                        </div>
                      </Label>
                    )
                  )}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            <Card className="morphic-blur animate-fade-in delay-300">
              <CardHeader>
                <CardTitle>Order Notes (Optional)</CardTitle>
                <CardDescription>
                  Add any special instructions or requests for your order.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="e.g., Leave package at the back door, call before delivery..."
                  className="min-h-[100px]"
                />
              </CardContent>
            </Card>

            {/* Terms and Newsletter */}
            <Card className="morphic-blur animate-fade-in delay-400">
              <CardContent className="pt-6 space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.terms}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({ ...prev, terms: !!checked }))
                    }
                    required
                  />
                  <Label
                    htmlFor="terms"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    I agree to the{" "}
                    <Link
                      href="/terms"
                      className="text-primary hover:underline"
                    >
                      Terms and Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/privacy"
                      className="text-primary hover:underline"
                    >
                      Privacy Policy
                    </Link>{" "}
                    *
                  </Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    checked={formData.newsletter}
                    onCheckedChange={(checked) =>
                      setFormData((prev) => ({
                        ...prev,
                        newsletter: !!checked,
                      }))
                    }
                  />
                  <Label
                    htmlFor="newsletter"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Subscribe to our newsletter for special offers and updates
                  </Label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
            <Card className="morphic-blur animate-fade-in delay-500">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mb-6">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <Image
                        src={
                          item.image ||
                          "/placeholder.svg?height=50&width=50&query=product thumbnail"
                        }
                        alt={item.name}
                        width={50}
                        height={50}
                        className="rounded object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-medium">
                        ETB {(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span>ETB {total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping:</span>
                    <span>
                      {shipping === 0 ? "Free" : `ETB ${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      VAT ({taxRate * 100}%):
                    </span>
                    <span>ETB {tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total:</span>
                    <span>ETB {finalTotal.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-3 animate-fade-in delay-600">
              <Button
                type="submit"
                size="lg"
                className="w-full btn-hover-lift"
                disabled={isProcessing || !formData.terms}
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <Shield className="h-4 w-4 mr-2" />
                    Place Order - ETB {finalTotal.toFixed(2)}
                  </>
                )}
              </Button>

              <div className="text-center text-xs text-muted-foreground space-y-1">
                <p>🔒 Secure payment processing</p>
                <p>📞 24/7 customer support</p>
                <p>🚚 Free delivery on orders over ETB 5,000</p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
