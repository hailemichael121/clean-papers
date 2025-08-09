"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { MorphicCard } from "./morphic-card";
import { Button } from "./ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const partners = Array.from({ length: 8 }, (_, i) => ({
  name: `Partner ${i + 1}`,
  logo: `/parttner/parttner-placeholder${i + 1}.png`,
}));

export function PartnersCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const itemsToShow = 4; // Number of partners visible at once

  const startAutoplay = () => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % partners.length);
    }, 3000);
  };

  const stopAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, []);

  const handlePrev = () => {
    stopAutoplay();
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + partners.length) % partners.length
    );
    startAutoplay();
  };

  const handleNext = () => {
    stopAutoplay();
    setCurrentIndex((prevIndex) => (prevIndex + 1) % partners.length);
    startAutoplay();
  };

  return (
    <div className="relative w-full overflow-hidden group">
      <div
        ref={carouselRef}
        className="flex transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)`,
        }}
      >
        {/* Duplicate partners to create an infinite loop effect */}
        {[...partners, ...partners].map((partner, index) => (
          <div
            key={`${partner.name}-${index}`}
            className="flex-shrink-0 w-1/4 px-2 sm:px-4"
          >
            <MorphicCard className="p-4 sm:p-6 text-center h-full flex items-center justify-center">
              <Image
                src={partner.logo || "/placeholder.svg"}
                alt={partner.name}
                width={120}
                height={60}
                className="mx-auto opacity-70 hover:opacity-100 transition-opacity duration-300"
              />
            </MorphicCard>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-background/50 hover:bg-background/70 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        onClick={handlePrev}
      >
        <ChevronLeft className="h-6 w-6" />
        <span className="sr-only">Previous partner</span>
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-background/50 hover:bg-background/70 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        onClick={handleNext}
      >
        <ChevronRight className="h-6 w-6" />
        <span className="sr-only">Next partner</span>
      </Button>
    </div>
  );
}
