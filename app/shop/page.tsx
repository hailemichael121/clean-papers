"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { useStore } from "@/lib/store";
import { useToast } from "@/components/ui/use-toast";
import { Product } from "@/types/product";
import Link from "next/link"; // Import Link

// Dummy product data
const products: Product[] = [
  {
    id: "1",
    name: "A4 Premium Copy Paper",
    description: "High-quality A4 paper, 80gsm, ideal for everyday printing.",
    price: 150.0,
    categories: ["Copy-Paper", "Printing-Paper"], // multiple categories here
    image: "/stack-of-a4-paper.png",
    rating: 4.5,
    reviews: 120,
  },
  {
    id: "2",
    name: "Textured Art Paper (A3)",
    description:
      "200gsm textured paper, perfect for artistic prints and crafts.",
    price: 350.0,
    categories: ["Specialty-Paper", "Printing-Paper"],
    image: "/textured-art-paper.png",
    rating: 4.8,
    reviews: 75,
  },
  {
    id: "3",
    name: "Glossy Photo Paper (A4)",
    description: "High-gloss finish, 220gsm, for vibrant photo prints.",
    price: 200.0,
    categories: ["Photo-Paper", "Printing-Paper"],
    image: "/glossy-photo-paper.png",
    rating: 4.7,
    reviews: 90,
  },
  {
    id: "4",

    name: "Eco-friendly Recycled Paper",
    description: "100% recycled paper, 75gsm, for sustainable printing.",
    price: 180.0,
    categories: ["Eco-friendly", "Printing-Paper"],
    image: "/eco-friendly-paper.png",
    rating: 4.6,
    reviews: 60,
  },
  {
    id: "5",
    name: "High-Speed Inkjet Printer",
    description: "Fast and efficient inkjet printer, ideal for home use.",
    price: 12000.0,
    categories: ["Printers-&-Machinery"],
    image: "/inkjet-printer.png",
    rating: 4.3,
    reviews: 45,
  },
  {
    id: "6",
    name: "Professional Laser Printer",
    description: "High-performance laser printer for office use.",
    price: 25000.0,
    categories: ["Printers-&-Machinery"],
    image: "/laser-printer.png",
    rating: 4.9,
    reviews: 30,
  },
  {
    id: "7",
    name: "Premium Quality T-Shirt",
    description: "100% cotton, available in various sizes and colors.",
    price: 800.0,
    categories: ["Apparel-&-Tools"],
    image: "/premium-tshirt.png",
    rating: 4.2,
    reviews: 150,
  },
  {
    id: "8",
    name: "Heavy-Duty Work Gloves",
    description: "Durable gloves for heavy-duty tasks, size M/L.",
    price: 250.0,
    categories: ["Apparel-&-Tools"],
    image: "/work-gloves.png",
    rating: 4.4,
    reviews: 80,
  },
];

export default function ShopPage() {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [category, setCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("price-asc");
  const [inStock, setInStock] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const queryCategory = searchParams.get("category") || "all";

  const { addToCart } = useStore();
  const { toast } = useToast();
  useEffect(() => {
    setCategory(queryCategory.toLowerCase());
  }, [queryCategory]);

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const normalizedCategory = category.toLowerCase();

      const matchesCategory =
        category === "all" ||
        product.categories.some(
          (cat) => cat.toLowerCase() === normalizedCategory
        );

      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];
      // For now, all products are "in stock" in this dummy data
      const matchesStock = !inStock || true; // If inStock is true, always show (since all are "in stock")

      return matchesSearch && matchesCategory && matchesPrice && matchesStock;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "name-desc") return b.name.localeCompare(a.name);
      if (sortBy === "rating-desc") return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    toast({
      title: "Added to Cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <h1 className="text-4xl font-bold text-center mb-8 animate-fade-in">
        Our Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="md:col-span-1 p-6 rounded-lg morphic-blur animate-fade-in">
          <h2 className="text-2xl font-semibold mb-6">Filters</h2>

          <div className="mb-6">
            <Label htmlFor="search" className="mb-2 block">
              Search Products
            </Label>
            <Input
              id="search"
              placeholder="Search by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <Label htmlFor="category" className="mb-2 block">
              Category
            </Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger id="category">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Copy-Paper">Copy Paper</SelectItem>
                <SelectItem value="Specialty-Paper">Specialty Paper</SelectItem>
                <SelectItem value="Photo-Paper">Photo Paper</SelectItem>
                <SelectItem value="Eco-friendly">Eco-friendly</SelectItem>
                <SelectItem value="Consumables">Consumables</SelectItem>
                <SelectItem value="Printing-Paper">Printing Paper</SelectItem>
                <SelectItem value="Printers-&-Machinery">
                  Printers & Machinery
                </SelectItem>
                <SelectItem value="Apparel-&-Tools">Apparel & Tools</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mb-6">
            <Label className="mb-4 block">
              Price Range: ETB {priceRange[0]} - ETB {priceRange[1]}
            </Label>
            <Slider
              min={0}
              max={1000}
              step={10}
              value={priceRange}
              onValueChange={(value: number[]) =>
                setPriceRange(value as [number, number])
              }
            />
          </div>

          <div className="mb-6">
            <Label htmlFor="sortBy" className="mb-2 block">
              Sort By
            </Label>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger id="sortBy">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="name-asc">Name: A-Z</SelectItem>
                <SelectItem value="name-desc">Name: Z-A</SelectItem>
                <SelectItem value="rating-desc">Rating: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="mb-6 flex items-center space-x-2">
            <Checkbox
              id="inStock"
              checked={inStock}
              onCheckedChange={(checked: boolean) => setInStock(checked)}
            />
            <Label htmlFor="inStock">In Stock Only</Label>
          </div>

          <Button
            className="w-full"
            onClick={() => {
              setPriceRange([0, 1000]);
              setCategory("all");
              setSearchTerm("");
              setSortBy("price-asc");
              setInStock(false);
            }}
          >
            Reset Filters
          </Button>
        </aside>

        {/* Product Grid */}
        <section className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              <p className="text-xl font-semibold">
                No products found matching your criteria.
              </p>
              <p className="mt-2">
                Try adjusting your filters or search terms.
              </p>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <Card
                key={product.id}
                className="flex flex-col morphic-blur animate-fade-in hover:shadow-lg transition-shadow duration-300"
              >
                <CardHeader className="p-0">
                  <Link
                    href={`/shop/${product.id}`}
                    className="relative w-full h-48 overflow-hidden rounded-t-lg block"
                  >
                    <Image
                      src={
                        product.image ||
                        "/placeholder.svg?height=200&width=300&query=product"
                      }
                      alt={product.name}
                      fill
                      style={{ objectFit: "cover" }}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="transition-transform duration-300 hover:scale-105"
                    />
                  </Link>
                </CardHeader>
                <CardContent className="flex-1 p-4">
                  <CardTitle className="text-lg font-semibold mb-2 line-clamp-2">
                    {product.name}
                  </CardTitle>
                  <CardDescription className="text-sm line-clamp-3">
                    {product.description}
                  </CardDescription>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xl font-bold text-primary">
                      ETB {product.price.toFixed(2)}
                    </span>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span className="mr-1">
                        ⭐ {product.rating.toFixed(1)}
                      </span>
                      <span>({product.reviews})</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </section>
      </div>
    </div>
  );
}
