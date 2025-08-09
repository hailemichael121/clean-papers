import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Users,
  TrendingUp,
  Clock,
  Shield,
  Truck,
  Calculator,
  FileText,
  Phone,
  Mail,
} from "lucide-react";

export default function BulkPage() {
  return (
    <div className="min-h-screen bg-[#F7F5F2]">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-[#7AA9A6] to-[#7AA9A6]/80">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="space-y-4">
                <Badge className="bg-white/20 text-white border-white/30">
                  B2B Solutions
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                  Bulk Orders & Business Solutions
                </h1>
                <p className="text-xl text-white/90 leading-relaxed">
                  Specialized pricing, credit terms, and dedicated support for
                  printing businesses across Addis Ababa.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white text-[#7AA9A6] hover:bg-white/90 px-8"
                >
                  Request Quote
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#7AA9A6] px-8"
                >
                  Apply for Credit
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">500+</div>
                  <div className="text-sm text-white/80">B2B Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">24h</div>
                  <div className="text-sm text-white/80">Quote Response</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">30%</div>
                  <div className="text-sm text-white/80">Avg. Savings</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Card className="bg-white p-8 shadow-2xl">
                <CardHeader className="pb-4">
                  <CardTitle className="text-foreground flex items-center">
                    <Calculator className="h-5 w-5 mr-2 text-[#7AA9A6]" />
                    Quick Quote Request
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Company Name"
                      className="border-[#BFC7C4]"
                    />
                    <Input
                      placeholder="Contact Person"
                      className="border-[#BFC7C4]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      placeholder="Email"
                      type="email"
                      className="border-[#BFC7C4]"
                    />
                    <Input placeholder="Phone" className="border-[#BFC7C4]" />
                  </div>
                  <Textarea
                    placeholder="Describe your requirements (products, quantities, delivery timeline...)"
                    className="border-[#BFC7C4] min-h-[100px]"
                  />
                  <Button className="w-full bg-[#7AA9A6] hover:bg-[#7AA9A6]/90 text-white">
                    Submit Quote Request
                  </Button>
                  <p className="text-xs text-foreground/70 text-center">
                    We'll respond within 24 hours with a detailed quote
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose Our B2B Program?
            </h2>
            <p className="text-lg text-foreground/70">
              Designed specifically for printing businesses and bulk buyers
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-[#BFC7C4] bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Volume Discounts
                </h3>
                <p className="text-foreground/70 mb-4">
                  Save up to 30% with our tiered pricing structure. The more you
                  buy, the more you save.
                </p>
                <div className="text-sm text-[#7AA9A6] font-medium">
                  • 100-499 units: 10% off
                  <br />
                  • 500-999 units: 20% off
                  <br />• 1000+ units: 30% off
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Flexible Payment Terms
                </h3>
                <p className="text-foreground/70 mb-4">
                  Net 30, 60, or 90-day payment terms available for qualified
                  businesses.
                </p>
                <div className="text-sm text-[#7AA9A6] font-medium">
                  • Credit application process
                  <br />
                  • Invoice-based billing
                  <br />• Purchase order support
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Dedicated Account Manager
                </h3>
                <p className="text-foreground/70 mb-4">
                  Personal support from a dedicated account manager who
                  understands your business.
                </p>
                <div className="text-sm text-[#7AA9A6] font-medium">
                  • Direct phone line
                  <br />
                  • Priority support
                  <br />• Custom solutions
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Priority Delivery
                </h3>
                <p className="text-foreground/70 mb-4">
                  Guaranteed delivery slots and expedited shipping for urgent
                  orders.
                </p>
                <div className="text-sm text-[#7AA9A6] font-medium">
                  • Scheduled deliveries
                  <br />
                  • Pallet shipping
                  <br />• Emergency orders
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Quality Guarantee
                </h3>
                <p className="text-foreground/70 mb-4">
                  100% satisfaction guarantee with easy returns and
                  replacements.
                </p>
                <div className="text-sm text-[#7AA9A6] font-medium">
                  • Quality assurance
                  <br />
                  • Easy returns
                  <br />• Product warranties
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Custom Reporting
                </h3>
                <p className="text-foreground/70 mb-4">
                  Detailed purchase reports and analytics to help manage your
                  inventory.
                </p>
                <div className="text-sm text-[#7AA9A6] font-medium">
                  • Monthly reports
                  <br />
                  • Usage analytics
                  <br />• Reorder alerts
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Volume Pricing Tiers
            </h2>
            <p className="text-lg text-foreground/70">
              Transparent pricing that scales with your business
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-[#BFC7C4] relative">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Starter
                </h3>
                <div className="text-3xl font-bold text-[#7AA9A6] mb-4">
                  10% OFF
                </div>
                <p className="text-foreground/70 mb-6">
                  Perfect for small printing shops
                </p>
                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">100-499 units per order</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Standard delivery</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Email support</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Net 30 payment terms</span>
                  </li>
                </ul>
                <Button className="w-full bg-[#7AA9A6] hover:bg-[#7AA9A6]/90 text-white">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="border-[#7AA9A6] border-2 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-[#7AA9A6] text-white">Most Popular</Badge>
              </div>
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Professional
                </h3>
                <div className="text-3xl font-bold text-[#7AA9A6] mb-4">
                  20% OFF
                </div>
                <p className="text-foreground/70 mb-6">
                  Ideal for growing businesses
                </p>
                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">500-999 units per order</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Priority delivery</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Phone & email support</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Net 60 payment terms</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Monthly reports</span>
                  </li>
                </ul>
                <Button className="w-full bg-[#7AA9A6] hover:bg-[#7AA9A6]/90 text-white">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] relative">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Enterprise
                </h3>
                <div className="text-3xl font-bold text-[#7AA9A6] mb-4">
                  30% OFF
                </div>
                <p className="text-foreground/70 mb-6">
                  For large printing operations
                </p>
                <ul className="space-y-3 text-left mb-8">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">1000+ units per order</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Express delivery</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Dedicated account manager</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Net 90 payment terms</span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">
                      Custom reporting & analytics
                    </span>
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-[#7AA9A6] rounded-full mr-3"></div>
                    <span className="text-sm">Custom product sourcing</span>
                  </li>
                </ul>
                <Button className="w-full bg-[#7AA9A6] hover:bg-[#7AA9A6]/90 text-white">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Order Section */}
      <section className="py-16 px-4 bg-[#D9CBBF]/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Quick Reorder System
              </h2>
              <p className="text-lg text-foreground/70 mb-6">
                Save time with our bulk ordering tools designed for repeat
                customers.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7AA9A6] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      SKU List Upload
                    </h4>
                    <p className="text-sm text-foreground/70">
                      Paste your SKU list with quantities for instant cart
                      population
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7AA9A6] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      One-Click Reorder
                    </h4>
                    <p className="text-sm text-foreground/70">
                      Reorder your previous purchases with a single click
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-[#7AA9A6] text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Saved Templates
                    </h4>
                    <p className="text-sm text-foreground/70">
                      Create and save order templates for recurring purchases
                    </p>
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                className="bg-[#7AA9A6] hover:bg-[#7AA9A6]/90 text-white"
              >
                Try Quick Order
              </Button>
            </div>

            <Card className="bg-white border-[#BFC7C4]">
              <CardHeader>
                <CardTitle className="text-foreground">
                  Quick SKU Order
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Paste your SKU list here:&#10;SKU001 x 500&#10;SKU002 x 250&#10;SKU003 x 1000"
                  className="border-[#BFC7C4] min-h-[120px] font-mono text-sm"
                />
                <div className="flex space-x-2">
                  <Button className="flex-1 bg-[#7AA9A6] hover:bg-[#7AA9A6]/90 text-white">
                    Add to Cart
                  </Button>
                  <Button
                    variant="outline"
                    className="border-[#7AA9A6] text-[#7AA9A6]"
                  >
                    Save Template
                  </Button>
                </div>
                <p className="text-xs text-foreground/70">
                  Format: SKU code followed by quantity (e.g., "SKU001 x 500")
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-foreground/70">
              Contact our B2B team for personalized assistance
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-[#BFC7C4] text-center">
              <CardContent className="p-8">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
                <p className="text-foreground/70 mb-4">
                  Speak directly with our B2B specialists
                </p>
                <div className="text-lg font-semibold text-[#7AA9A6]">
                  +251 11 XXX XXXX
                </div>
                <div className="text-sm text-foreground/70 mt-1">
                  Mon-Fri, 8AM-6PM
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] text-center">
              <CardContent className="p-8">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
                <p className="text-foreground/70 mb-4">
                  Send us your requirements for a detailed quote
                </p>
                <div className="text-lg font-semibold text-[#7AA9A6]">
                  b2b@cleanpapers.et
                </div>
                <div className="text-sm text-foreground/70 mt-1">
                  24h response time
                </div>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] text-center">
              <CardContent className="p-8">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Visit Us</h3>
                <p className="text-foreground/70 mb-4">
                  Schedule a meeting at our showroom
                </p>
                <div className="text-lg font-semibold text-[#7AA9A6]">
                  Addis Ababa
                </div>
                <div className="text-sm text-foreground/70 mt-1">
                  By appointment
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <div className="text-lg leading-tight">ንፁህ</div>
                <div className="text-xs tracking-wider font-medium">
                  CLEAN PAPERS
                </div>
              </div>
              <p className="text-white/70 mb-4">
                Premium paper & printing supplies for professional results.
              </p>
              <div className="text-sm text-white/70">
                <p>Addis Ababa, Ethiopia</p>
                <p>+251 11 XXX XXXX</p>
                <p>info@cleanpapers.et</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link
                    href="/shop/printing-paper"
                    className="hover:text-white transition-colors"
                  >
                    Printing Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/office-paper"
                    className="hover:text-white transition-colors"
                  >
                    Office Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/specialty"
                    className="hover:text-white transition-colors"
                  >
                    Specialty Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/printers"
                    className="hover:text-white transition-colors"
                  >
                    Printers & Machinery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/consumables"
                    className="hover:text-white transition-colors"
                  >
                    Inks & Consumables
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link
                    href="/services/printing"
                    className="hover:text-white transition-colors"
                  >
                    Custom Printing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/cutting"
                    className="hover:text-white transition-colors"
                  >
                    Paper Cutting
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/finishing"
                    className="hover:text-white transition-colors"
                  >
                    Finishing Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bulk"
                    className="hover:text-white transition-colors"
                  >
                    Bulk Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/samples"
                    className="hover:text-white transition-colors"
                  >
                    Sample Program
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="hover:text-white transition-colors"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sustainability"
                    className="hover:text-white transition-colors"
                  >
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-white transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 mt-8 pt-8 text-center text-white/70">
            <p>&copy; 2024 Clean Papers (ንፁህ). All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
