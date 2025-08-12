"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ShoppingCart, User, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { useStore } from "@/lib/store";
import { CartSheet } from "@/components/cart-sheet";
import { useEffect, useState } from "react";
import Image from "next/image";

export function Navigation() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { getCartItemCount } = useStore();
  const cartItemCount = getCartItemCount();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "B3B", href: "/bulk" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 h-16 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pt-4 pb-2 shadow-md transition-colors duration-300">
      <div className="container flex h-12 items-center justify-between mt-4 mb-4">
        {/* Logo/Brand Name */}

        <div className="mb-0 flex flex-h items-center">
          {/*
            
            <Link
              href="/"
              className="relative flex flex-col items-start px-2 py-1 cursor-pointer select-none
                      bg-white/20 backdrop-blur-md rounded-md
                      shadow-[0_4px_30px_rgba(255,255,255,0.1)] transition-colors duration-300 hover:bg-white/30 m-0"
              style={{ fontFamily: "MyAmharicFont, sans-serif" }}
            >
              <span className="text-primary font-bold text-5xl leading-none pt-2">
                ንፁህ
              </span>
              <span className="hidden md:inline text-primary font-bold text-xl leading-none tracking-wide">
                ወረቀት አቅራቢ
              </span>

              {isMounted && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-full w-8 pointer-events-none"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                    background:
                      theme === "dark"
                        ? "linear-gradient(to top left, rgba(255,255,255,0.4), transparent)"
                        : "linear-gradient(to top left, rgba(0,0,0,0.1), transparent)",
                    transformOrigin: "top right",
                    transform: "skewX(-15deg)",
                    boxShadow:
                      theme === "dark"
                        ? "inset -2px 0 6px rgba(255,255,255,0.3)"
                        : "inset -2px 0 6px rgba(0,0,0,0.15)",
                  }}
                />
              )}
            </Link> */}
          {isMounted ? (
            <Image
              src={
                theme === "dark" ? "/logoHeaderDarkmode.png" : "/logoHeader.png"
              }
              alt="Clean Papers Logo"
              width={60}
              height={40}
              className="h-30 w-40 mb-4"
              priority
            />
          ) : (
            // Optional: render nothing or a simple placeholder on server
            <div style={{ width: 100, height: 100 }} />
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === item.href
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/partners"
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              pathname === "/partners"
                ? "text-primary"
                : "text-muted-foreground"
            )}
          >
            Partners
          </Link>
        </nav>

        {/* Right-aligned actions */}
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {isMounted &&
              (theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              ))}
            <span className="sr-only">Toggle theme</span>
          </Button>
          <CartSheet>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {cartItemCount}
                </span>
              )}
              <span className="sr-only">View cart</span>
            </Button>
          </CartSheet>
          <Link href="/account">
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>
          </Link>

          {/* Mobile Navigation Toggle */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col gap-4 pt-6">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "text-lg font-medium transition-colors hover:text-primary",
                      pathname === item.href
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.name}
                  </Link>
                ))}

                <Link
                  href="/partners"
                  className={cn(
                    "text-lg font-medium transition-colors hover:text-primary",
                    pathname === "/partners"
                      ? "text-primary"
                      : "text-muted-foreground"
                  )}
                >
                  Partners
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
