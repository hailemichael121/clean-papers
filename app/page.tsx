"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MorphicCard } from "@/components/morphic-card";
import { PartnersCarousel } from "@/components/partners-carousel";
import { useStore } from "@/lib/store";
import {
  ShoppingCart,
  FileText,
  Printer,
  Shirt,
  Package,
  ArrowRight,
  Star,
  Truck,
  Shield,
  Users,
  Quote,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { FancyCTA } from "@/components/ui/FancyCTA";

const testimonials = [
  {
    name: "Dawit Alemayehu",
    company: "Addis Print Solutions",
    text: "Clean Papers  has transformed our printing business. The quality is exceptional and delivery is always on time.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=DA",
  },
  {
    name: "Sara Tekle",
    company: "Modern Graphics",
    text: "Best paper supplier in Ethiopia. Their B2B program saved us 25% on our monthly costs.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=ST",
  },
  {
    name: "Michael Haile",
    company: "Creative Print House",
    text: "Professional service and premium quality papers. Highly recommended for serious printing businesses.",
    rating: 5,
    image: "/placeholder.svg?height=60&width=60&text=MH",
  },
];
const categories = [
  {
    icon: FileText,
    title: "Copy Paper",
    desc: "High-quality papers for everyday copying and printing.",
    href: "/shop?category=copy-paper",
  },
  {
    icon: FileText,
    title: "Specialty Paper",
    desc: "Unique textures and finishes for creative projects.",
    href: "/shop?category=specialty-paper",
  },
  {
    icon: FileText,
    title: "Photo Paper",
    desc: "Glossy and matte papers for stunning photo prints.",
    href: "/shop?category=photo-paper",
  },
  {
    icon: FileText,
    title: "Eco-friendly",
    desc: "Sustainable and recycled printing papers.",
    href: "/shop?category=eco-friendly",
  },
  {
    icon: Package,
    title: "Consumables",
    desc: "Quality inks and printing supplies.",
    href: "/shop?category=consumables",
  },
  {
    icon: FileText,
    title: "Printing Paper",
    desc: "Premium papers by weight, finish & size.",
    href: "/shop?category=printing-paper",
  },
  {
    icon: Printer,
    title: "Printers & Machinery",
    desc: "Professional printing equipment.",
    href: "/shop?category=printers-machinery",
  },
  {
    icon: Shirt,
    title: "Apparel & Tools",
    desc: "Garments and finishing tools for printing.",
    href: "/shop?category=apparel-tools",
  },
];

export default function HomePage() {
  const addToCart = useStore((state) => state.addToCart);
  const { toast } = useToast();

  const handleAddToCart = (product: any) => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        categories: [product.category],
        description: product.description || "",
        rating: product.rating || 0,
        reviews: product.reviews || [],
      },
      1
    );
    toast({
      title: "Added to Cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                  <span
                    className="block text-13xl mb-2 text-primary"
                    style={{ fontFamily: "MyAmharicFont, sans-serif" }}
                  >
                    ንፁህ
                  </span>
                  Premium Paper & Printing Supplies
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Professional-grade paper, consumables, and equipment for
                  Ethiopia's printing industry. Quality materials delivered
                  across Addis Ababa and Hawassa.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/shop">
                  <Button
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                  >
                    Shop Paper
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/bulk">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8"
                  >
                    Request Quote
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Next-day delivery
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Quality guaranteed
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    B2B specialists
                  </span>
                </div>
              </div>
            </div>

            <div className="relative shadow-lg rounded-lg overflow-hidden">
              <MorphicCard className="p-8" glow>
                <Image
                  src="/Herroimage.png"
                  alt="Premium paper stack"
                  width={500}
                  height={400}
                  className="rounded-lg"
                />
              </MorphicCard>
              <div className="absolute -bottom-4 -right-4 bg-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm">Products</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-muted-foreground">
              Everything you need for professional printing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <MorphicCard key={index} className="p-6 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <category.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {category.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {category.desc}
                </p>
                <Link href={category.href}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:text-primary/80"
                  >
                    Browse <ArrowRight className="ml-1 h-3 w-3" />
                  </Button>
                </Link>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Featured Products
              </h2>
              <p className="text-muted-foreground">
                Popular items among professional printers
              </p>
            </div>
            <Link href="/shop">
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                View All Products
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                id: "1",
                name: "Premium Gloss Coated 170gsm - A4",
                category: "Printing Paper",
                price: 2450,
                originalPrice: 2800,
                image: "/PremiumGlossCoated170gsm-A4.jpg",
                badge: "Popular",
              },
              {
                id: "2",
                name: "Premium Office Paper 80gsm - A4",
                category: "Office Paper",
                price: 1200,
                image: "/PremiumOfficePaper80gsm-A4.png",
                badge: "Best Value",
              },
              {
                id: "3",
                name: "Fine Art Textured 300gsm - A3",
                category: "Specialty Paper",
                price: 4800,
                image: "/FineArtTextured300gsm-A3.jpg",
                badge: "Premium",
              },
            ].map((product) => (
              <MorphicCard key={product.id} className="p-0">
                <div className="relative">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    width={300}
                    height={200}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                    {product.badge}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    High-quality paper for professional printing
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="text-lg font-bold text-foreground">
                        ETB {product.price.toLocaleString()}
                      </div>
                      {product.originalPrice && (
                        <div className="text-sm text-muted-foreground line-through">
                          ETB {product.originalPrice.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Our Trusted Partners
            </h2>
            <p className="text-lg text-muted-foreground">
              Working with world-class manufacturers
            </p>
          </div>
          <PartnersCarousel />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-muted/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground">
              Trusted by Ethiopia's printing professionals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <MorphicCard key={index} className="p-6">
                <div className="flex items-center mb-4">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    width={60}
                    height={60}
                    className="rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-primary mb-2" />
                <p className="text-muted-foreground italic">
                  "{testimonial.text}"
                </p>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Why Choose Clean Papers ?
            </h2>
            <p className="text-lg text-muted-foreground">
              Trusted by Ethiopia's printing professionals
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Star,
                title: "Premium Quality",
                desc: "Carefully selected papers and supplies from trusted manufacturers worldwide",
              },
              {
                icon: Truck,
                title: "Fast Delivery",
                desc: "Next-day delivery across Addis Ababa and Hawassa, with bulk shipping options",
              },
              {
                icon: Users,
                title: "B2B Expertise",
                desc: "Specialized support for printing businesses with volume discounts and credit terms",
              },
            ].map((feature, index) => (
              <MorphicCard key={index} className="p-8 text-center">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </MorphicCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-secondary">
        <FancyCTA />
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="mb-6 flex flex-h items-center">
                <Image
                  src="/logo.png"
                  alt="Clean Papers Logo"
                  width={100}
                  height={100}
                  className="h-20 w-30 mb-4"
                />{" "}
                <p className="text-foreground mb-4  font-semibold">
                  Clean Papers{" "}
                  <span className="text-muted-foreground font-normal fontsize-sm">
                    Premium paper & printing supplies for better results.
                  </span>
                </p>
              </div>

              {/* Beautiful Google Maps Embed */}
              <div className="overflow-hidden rounded-xl shadow-lg ring-1 ring-border hover:scale-[1.02] transition-transform duration-300">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31524.80263591223!2d38.73967122116975!3d9.008873213782298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85e2aff5be9f%3A0xf3c31acfb90e54e3!2sMerkato!5e0!3m2!1sen!2set!4v1754694720116!5m2!1sen!2set"
                  className="w-full h-48 md:h-56"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Contact Info */}
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  <span>+251 937 734 685</span>
                </div>
                <div className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  <span>yihunaaashe@gmail.com</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Shop</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    href="/shop/printing-paper"
                    className="hover:text-foreground transition-colors"
                  >
                    Printing Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=office-paper"
                    className="hover:text-foreground transition-colors"
                  >
                    Office Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=specialty"
                    className="hover:text-foreground transition-colors"
                  >
                    Specialty Paper
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=printers"
                    className="hover:text-foreground transition-colors"
                  >
                    Printers & Machinery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=consumables"
                    className="hover:text-foreground transition-colors"
                  >
                    Inks & Consumables
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    href="/services/printing"
                    className="hover:text-foreground transition-colors"
                  >
                    Custom Printing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/cutting"
                    className="hover:text-foreground transition-colors"
                  >
                    Paper Cutting
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/finishing"
                    className="hover:text-foreground transition-colors"
                  >
                    Finishing Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/bulk"
                    className="hover:text-foreground transition-colors"
                  >
                    Bulk Orders
                  </Link>
                </li>
                <li>
                  <Link
                    href="/samples"
                    className="hover:text-foreground transition-colors"
                  >
                    Sample Program
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-foreground transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-foreground transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners"
                    className="hover:text-foreground transition-colors"
                  >
                    Partners
                  </Link>
                </li>
                <li>
                  <Link
                    href="/careers"
                    className="hover:text-foreground transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-foreground transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>
              &copy; 2024 Clean Papers (ንፁህ). All rights reserved. Founded by
              Yihun Shekuri - Visionary Entrepreneur
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
