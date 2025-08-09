"use client";

import Image from "next/image";
import { MorphicCard } from "./morphic-card";
import { cn } from "@/lib/utils";

interface PartnerCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  logo: string;
  description?: string;
}

export function PartnerCard({
  name,
  logo,
  description,
  className,
  ...props
}: PartnerCardProps) {
  return (
    <MorphicCard
      className={cn(
        "flex flex-col items-center p-6 text-center transition-transform duration-300 hover:scale-[1.02] hover:shadow-xl",
        className
      )}
      {...props}
    >
      <Image
        src={logo || "/placeholder.svg?height=80&width=160&text=Partner"}
        alt={name}
        width={160}
        height={80}
        className="mb-4 object-contain opacity-80 hover:opacity-100 transition-opacity duration-300"
      />
      <h3 className="text-xl font-semibold mb-2 text-primary">{name}</h3>
      {description && (
        <p className="text-muted-foreground text-sm">{description}</p>
      )}
    </MorphicCard>
  );
}
