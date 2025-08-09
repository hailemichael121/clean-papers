"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Star,
  ShoppingCart,
  ArrowLeft,
  Truck,
  Shield,
  Package,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/use-toast";
import { Product } from "@/types/product";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

// Dummy product data (should ideally come from an API)
const products: Product[] = [
  {
    id: "1",
    name: "A4 Premium Copy Paper",
    description:
      "High-quality A4 paper, 80gsm, ideal for everyday printing. This paper offers excellent brightness and smoothness, ensuring crisp and clear prints for all your documents. Perfect for office, school, and home use.",
    price: 150.0,
    category: "Copy Paper",
    image: "/stack-of-a4-paper.png",
    rating: 4.5,
    reviews: 120,
  },
  {
    id: "2",
    name: "Textured Art Paper (A3)",
    description:
      "200gsm textured paper, perfect for artistic prints and crafts. Its unique surface adds depth and character to your designs, making it ideal for invitations, greeting cards, and fine art reproductions. A3 size provides ample space for larger projects.",
    price: 350.0,
    category: "Specialty Paper",
    image: "/textured-art-paper.png",
    rating: 4.8,
    reviews: 75,
  },
  {
    id: "3",
    name: "Glossy Photo Paper",
    description:
      "260gsm glossy paper for vibrant photo prints. This paper is designed to bring your photos to life with brilliant colors and sharp details. It's quick-drying and smudge-resistant, ensuring professional-looking results every time.",
    price: 420.0,
    category: "Photo Paper",
    image: "/placeholder-b89nv.png",
    rating: 4.7,
    reviews: 90,
  },
  {
    id: "4",
    name: "Recycled Kraft Paper",
    description:
      "Eco-friendly 120gsm kraft paper, great for packaging and rustic designs. Made from recycled materials, this durable paper is perfect for sustainable packaging, creative crafts, and adding a natural touch to your projects.",
    price: 120.0,
    category: "Eco-friendly",
    image: "/placeholder-u2qhu.png",
    rating: 4.2,
    reviews: 50,
  },
  {
    id: "5",
    name: "Fine Art Paper",
    description:
      "300gsm archival quality paper for professional art reproductions. This premium paper ensures longevity and color accuracy for your most valuable artworks and prints. Acid-free and designed for exceptional detail.",
    price: 600.0,
    category: "Specialty Paper",
    image: "/fine-art-paper-texture.png",
    rating: 4.9,
    reviews: 30,
  },
  {
    id: "6",
    name: "Thermal Receipt Rolls",
    description:
      "Standard thermal paper rolls for POS systems. High-quality, clear printing for all your transaction needs. Compatible with most thermal printers.",
    price: 80.0,
    category: "Consumables",
    image: "/placeholder-o7pay.png",
    rating: 4.0,
    reviews: 150,
  },
  {
    id: "7",
    name: "Inkjet Printer Ink (Black)",
    description:
      "Compatible black ink cartridge for various inkjet printers. Delivers sharp, long-lasting black text and images. Easy to install and reliable performance.",
    price: 250.0,
    category: "Consumables",
    image: "/placeholder-rse6v.png",
    rating: 4.3,
    reviews: 100,
  },
  {
    id: "8",
    name: "Laser Printer Toner (Cyan)",
    description:
      "High-yield cyan toner cartridge for laser printers. Produces vibrant and consistent color prints. Designed for efficiency and professional results.",
    price: 800.0,
    category: "Consumables",
    image: "/placeholder-1hd5y.png",
    rating: 4.6,
    reviews: 60,
  },
];

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.productId as string;
  const product = products.find((p) => p.id === productId);

  const { addToCart } = useStore();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The product you are looking for does not exist.
        </p>
        <Link href="/shop">
          <Button>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Shop
          </Button>
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to Cart!",
      description: `${quantity} x ${product.name} added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to all products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Product Image Gallery */}
        <div className="relative h-[400px] md:h-[550px] rounded-lg overflow-hidden shadow-lg morphic-blur">
          <Image
            src={
              product.image ||
              "/placeholder.svg?height=550&width=600&query=product image"
            }
            alt={product.name}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="animate-fade-in"
            priority
          />
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-foreground">{product.name}</h1>
          <p className="text-2xl font-semibold text-primary">
            ETB {product.price.toFixed(2)}
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating) ? "fill-current" : ""
                  }`}
                />
              ))}
            </div>
            <span>
              {product.rating.toFixed(1)} ({product.reviews} reviews)
            </span>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>

          <Separator />

          {/* Quantity Selector and Add to Cart */}
          <div className="flex items-center gap-4">
            <Label htmlFor="quantity" className="text-lg font-medium">
              Quantity:
            </Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) =>
                setQuantity(Math.max(1, parseInt(e.target.value) || 1))
              }
              className="w-24 text-center"
            />
            <Button className="flex-1 btn-hover-lift" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2 h-5 w-5" /> Add to Cart
            </Button>
          </div>

          <Separator />

          {/* Key Features/Benefits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-primary" />
              <span>Fast Delivery (Addis Ababa & Hawassa)</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <span>Quality Guaranteed</span>
            </div>
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-primary" />
              <span>Secure Packaging</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              <span>Customer Favorite</span>
            </div>
          </div>

          {/* Reviews Section (Placeholder) */}
          <Card className="mt-8 morphic-blur">
            <CardHeader>
              <CardTitle>Customer Reviews</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                No reviews yet. Be the first to review this product!
              </p>
              <Button variant="outline">Write a Review</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
