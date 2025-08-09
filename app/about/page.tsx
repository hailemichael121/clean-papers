import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Heart,
  Users,
  Award,
  Leaf,
  Globe,
  Target,
  Eye,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-secondary text-foreground">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-[#7AA9A6]/10 text-[#7AA9A6] border-[#7AA9A6]/20">
                  Our Story
                </Badge>
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  <span className="block text-3xl mb-2">ንፁህ</span>
                  Rooted in Addis Ababa
                </h1>
                <p className="text-xl text-foreground/70 leading-relaxed">
                  Since our founding, we've been dedicated to providing
                  Ethiopia's printing industry with premium papers and supplies
                  that meet international standards while supporting local
                  businesses.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#7AA9A6]">2018</div>
                  <div className="text-sm text-foreground/70">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#7AA9A6]">500+</div>
                  <div className="text-sm text-foreground/70">
                    Happy Customers
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#7AA9A6]">1000+</div>
                  <div className="text-sm text-foreground/70">Products</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-secondary rounded-2xl p-8 shadow-lg">
                <Image
                  src="/placeholder.svg?height=400&width=500"
                  alt="Clean Papers  office in Addis Ababa"
                  width={500}
                  height={400}
                  className="rounded-lg"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#7AA9A6] text-secondary p-4 rounded-xl">
                <div className="text-lg font-bold">Addis Ababa</div>
                <div className="text-sm">Ethiopia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 bg-secondary">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="border-[#BFC7C4] bg-[#7AA9A6]/5">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-[#7AA9A6] w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Target className="h-6 w-6 text-secondary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">
                    Our Mission
                  </h2>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  To empower Ethiopia's printing industry by providing access to
                  premium-quality papers, consumables, and equipment that enable
                  local businesses to produce world-class printed materials. We
                  bridge the gap between international standards and local
                  accessibility.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-[#D9CBBF]/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="bg-[#D9CBBF] w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <Eye className="h-6 w-6 text-foreground" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">
                    Our Vision
                  </h2>
                </div>
                <p className="text-foreground/70 leading-relaxed">
                  To become the leading supplier of printing materials in East
                  Africa, known for our commitment to quality, sustainability,
                  and customer success. We envision a thriving printing
                  ecosystem that contributes to Ethiopia's economic growth and
                  cultural expression.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Values
            </h2>
            <p className="text-lg text-foreground/70">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-[#BFC7C4] bg-secondary text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Quality First
                </h3>
                <p className="text-sm text-foreground/70">
                  We source only the finest materials from trusted manufacturers
                  worldwide, ensuring consistent quality in every product.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-secondary text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Customer Success
                </h3>
                <p className="text-sm text-foreground/70">
                  Your success is our success. We provide personalized support
                  and solutions tailored to your specific needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-secondary text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Sustainability
                </h3>
                <p className="text-sm text-foreground/70">
                  We're committed to environmental responsibility through
                  eco-friendly products and sustainable business practices.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-secondary text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="bg-[#7AA9A6]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  Community
                </h3>
                <p className="text-sm text-foreground/70">
                  We believe in supporting local businesses and contributing to
                  the growth of Ethiopia's printing industry.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 px-4 bg-secondary">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-foreground/70">
              The people behind Clean Papers
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-[#BFC7C4] bg-secondary text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-[#7AA9A6]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  Dawit Alemayehu
                </h3>
                <p className="text-sm text-[#7AA9A6] mb-3">Founder & CEO</p>
                <p className="text-sm text-foreground/70">
                  With 15 years in the printing industry, Dawit founded Clean
                  Papers to bridge the quality gap in Ethiopia's market.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-secondary text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-[#7AA9A6]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  Sara Tekle
                </h3>
                <p className="text-sm text-[#7AA9A6] mb-3">
                  Operations Manager
                </p>
                <p className="text-sm text-foreground/70">
                  Sara ensures smooth operations and maintains our high
                  standards of customer service and product quality.
                </p>
              </CardContent>
            </Card>

            <Card className="border-[#BFC7C4] bg-secondary text-center">
              <CardContent className="p-6">
                <div className="w-24 h-24 bg-[#7AA9A6]/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-12 w-12 text-[#7AA9A6]" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  Michael Haile
                </h3>
                <p className="text-sm text-[#7AA9A6] mb-3">
                  Technical Specialist
                </p>
                <p className="text-sm text-foreground/70">
                  Michael provides technical expertise and helps customers
                  choose the right products for their specific needs.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-16 px-4 bg-[#D9CBBF]/20">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                  <Leaf className="h-6 w-6 text-secondary" />
                </div>
                <h2 className="text-3xl font-bold text-foreground">
                  Sustainability Commitment
                </h2>
              </div>

              <p className="text-lg text-foreground/70 mb-6">
                We believe in responsible business practices that protect our
                environment while supporting economic growth.
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-secondary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Eco-Friendly Products
                    </h4>
                    <p className="text-sm text-foreground/70">
                      We offer a wide range of recycled and sustainably sourced
                      papers
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-secondary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Waste Reduction
                    </h4>
                    <p className="text-sm text-foreground/70">
                      Efficient packaging and logistics to minimize
                      environmental impact
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-green-600 text-secondary rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">
                      Local Sourcing
                    </h4>
                    <p className="text-sm text-foreground/70">
                      Supporting local suppliers and reducing transportation
                      emissions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/placeholder.svg?height=400&width=500"
                alt="Sustainable paper production"
                width={500}
                height={400}
                className="rounded-2xl shadow-lg"
              />
              <div className="absolute -bottom-4 -left-4 bg-green-600 text-secondary p-4 rounded-xl">
                <div className="text-lg font-bold">100%</div>
                <div className="text-sm">Recyclable</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-secondary text-background">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-background mb-4">
            Join Our Growing Community
          </h2>
          <p className="text-xl text-primary/90 mb-8">
            Become part of Ethiopia's premier printing supply network
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-secondary text-primary hover:bg-secondary/90 px-8"
            >
              Start Shopping
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-[#7AA9A6] px-8"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-secondary py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <div className="text-lg leading-tight">ንፁህ</div>
                <div className="text-xs tracking-wider font-medium">
                  CLEAN PAPERS
                </div>
              </div>
              <p className="text-secondary/70 mb-4">
                Premium paper & printing supplies for professional results.
              </p>
              <div className="text-sm text-secondary/70">
                <p>Addis Ababa, Ethiopia</p>
                <p>+251 11 XXX XXXX</p>
                <p>info@cleanpapers.et</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-secondary/70">
                <li>
                  <Link
                    href="/shop/printing-paper"
                    className="hover:text-secondary transition-colors"
                  >
                    Printing Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/office-paper"
                    className="hover:text-secondary transition-colors"
                  >
                    Office Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/specialty"
                    className="hover:text-secondary transition-colors"
                  >
                    Specialty Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/printers"
                    className="hover:text-secondary transition-colors"
                  >
                    Printers & Machinery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop/consumables"
                    className="hover:text-secondary transition-colors"
                  >
                    Inks & Consumables
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-secondary/70">
                <li>
                  <Link
                    href="/services/printing"
                    className="hover:text-secondary transition-colors"
                  >
                    Custom Printing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/cutting"
                    className="hover:text-secondary transition-colors"
                  >
                    Paper Cutting
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/finishing"
                    className="hover:text-secondary transition-colors"
                  >
                    Finishing Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bulk"
                    className="hover:text-secondary transition-colors"
                  >
                    Bulk Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/samples"
                    className="hover:text-secondary transition-colors"
                  >
                    Sample Program
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-secondary/70">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-secondary transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-secondary transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/resources"
                    className="hover:text-secondary transition-colors"
                  >
                    Resources
                  </Link>
                </li>
                <li>
                  <Link
                    href="/sustainability"
                    className="hover:text-secondary transition-colors"
                  >
                    Sustainability
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-secondary transition-colors"
                  >
                    Careers
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-secondary/20 mt-8 pt-8 text-center text-secondary/70">
            <p>&copy; 2024 Clean Papers (ንፁህ). All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
