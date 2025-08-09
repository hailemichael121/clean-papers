"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function FancyCTA() {
  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary/80 to-secondary animate-gradient-x" />

      <div className="relative container mx-auto max-w-4xl text-center z-10">
        {/* Heading */}
        <motion.h2
          className="text-4xl font-extrabold text-primary-background mb-4 drop-shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Ready to upgrade your printing supplies?
        </motion.h2>

        {/* Subheading */}
        <motion.p
          className="text-xl text-primary-background/90 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Join hundreds of satisfied customers across Ethiopia
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="/shop">
            <Button
              size="lg"
              variant="outline"
              className="bg-background border-primary-background text-foreground hover:scale-105 hover:shadow-lg hover:shadow-primary/50 transition-all px-8"
            >
              Start Shopping
            </Button>
          </Link>
          <Link href="/bulk">
            <Button
              size="lg"
              variant="outline"
              className="border-primary-background text-foreground hover:scale-105 hover:shadow-lg hover:shadow-primary/50 transition-all px-8"
            >
              Request Bulk Quote
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
