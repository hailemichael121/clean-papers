"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface MorphicCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  animate?: boolean;
  delay?: number;
}

export function MorphicCard({
  children,
  className,
  hover = true,
  glow = false,
  animate = false,
  delay = 0,
}: MorphicCardProps) {
  const [isVisible, setIsVisible] = useState(!animate);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [animate, delay]);

  return (
    <Card
      className={cn(
        // Base styles with light + dark mode
        "relative overflow-hidden border border-gray-300 dark:border-gray-700",
        "bg-white/80 dark:bg-gray-900/70 backdrop-blur-md transition-all duration-500",

        // Soft gradient overlays
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-primary/20 before:to-transparent before:opacity-30 dark:before:from-primary/10 before:transition-opacity before:duration-300",
        "after:absolute after:inset-0 after:bg-gradient-to-r after:from-transparent after:via-primary/30 dark:after:via-primary/20 after:to-transparent after:translate-x-[-100%] after:transition-transform after:duration-1000",

        // Hover effects
        hover &&
          "hover:before:opacity-60 hover:shadow-lg hover:shadow-primary/40 hover:-translate-y-1 hover:scale-[1.04] hover:after:translate-x-[100%] dark:hover:shadow-primary/30",

        // Glow effect
        glow &&
          "shadow-lg shadow-primary/40 dark:shadow-primary/20 ring-1 ring-primary/30 dark:ring-primary/20",

        // Animation
        animate && !isVisible && "opacity-0 translate-y-8 scale-95",
        animate &&
          isVisible &&
          "opacity-100 translate-y-0 scale-100 animate-in fade-in-0 slide-in-from-bottom-4",

        className
      )}
    >
      <CardContent className="relative z-10 p-0">{children}</CardContent>
    </Card>
  );
}

export function AnimatedMorphicCard({
  children,
  delay = 0,
  ...props
}: MorphicCardProps) {
  return (
    <MorphicCard animate delay={delay} {...props}>
      {children}
    </MorphicCard>
  );
}
