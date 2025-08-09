import { Button } from "@/components/ui/button";
import { MorphicCard } from "@/components/morphic-card";
import { PartnersCarousel } from "@/components/partners-carousel";
import Link from "next/link";
import { Handshake, TrendingUp, Globe, Lightbulb } from "lucide-react";
import { PartnerCard } from "@/components/partners-card";

const featuredPartners = [
  {
    name: "EcoPrint Solutions",
    logo: "/parttner/parttner-placeholder1.png",
    description: "Leading the way in sustainable printing technology.",
  },
  {
    name: "Green Supply Co.",
    logo: "/parttner/parttner-placeholder2.png",
    description: "Our primary supplier of recycled paper pulp.",
  },
  {
    name: "Addis Logistics",
    logo: "/parttner/parttner-placeholder3.png",
    description:
      "Ensuring efficient and eco-friendly delivery across Ethiopia.",
  },
  {
    name: "Community Empowerment NGO",
    logo: "/parttner/parttner-placeholder4.png",
    description:
      "Collaborating on social impact projects in local communities.",
  },
];

const partnershipBenefits = [
  {
    title: "Mutual Growth",
    description:
      "Expand your market reach and grow your business alongside a trusted, sustainable brand.",
    icon: TrendingUp,
  },
  {
    title: "Sustainable Impact",
    description:
      "Contribute to a greener future by partnering with a company committed to eco-friendly practices.",
    icon: Globe,
  },
  {
    title: "Innovation & Collaboration",
    description:
      "Work with our team on new product development and innovative solutions.",
    icon: Lightbulb,
  },
  {
    title: "Strong Relationships",
    description:
      "Benefit from dedicated support and long-term, reliable partnerships.",
    icon: Handshake,
  },
];

export default function PartnersPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-background to-muted">
      <div className="max-w-6xl w-full space-y-16">
        {/* Hero Section */}
        <MorphicCard className="p-8 md:p-12 text-center animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-primary">
            Partner with Clean Papers
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join our network of esteemed partners and contribute to a
            sustainable future while achieving mutual success.
          </p>
          <Button
            asChild
            size="lg"
            className="btn-hover-lift animate-bounce-slow"
          >
            <Link href="/contact">Become a Partner</Link>
          </Button>
        </MorphicCard>

        {/* Our Valued Partners Section */}
        <section className="text-center animate-fade-in delay-100">
          <h2 className="text-4xl font-bold mb-8 text-primary">
            Our Valued Partners
          </h2>
          <PartnersCarousel />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {featuredPartners.map((partner, index) => (
              <PartnerCard
                key={partner.name}
                name={partner.name}
                logo={partner.logo}
                description={partner.description}
                className={`animate-fade-in delay-${200 + index * 100}`}
              />
            ))}
          </div>
        </section>

        {/* Why Partner With Us Section */}
        <section className="text-center animate-fade-in delay-600">
          <h2 className="text-4xl font-bold mb-8 text-primary">
            Why Partner With Us?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipBenefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <MorphicCard
                  key={benefit.title}
                  className={`p-6 flex flex-col items-center text-center animate-fade-in delay-${
                    700 + index * 100
                  }`}
                >
                  <Icon className="h-12 w-12 text-primary mb-4 animate-pulse-subtle" />
                  <h3 className="text-xl font-semibold mb-2 text-primary">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </MorphicCard>
              );
            })}
          </div>
        </section>

        {/* Partnership Tiers/Process (Placeholder) */}
        <MorphicCard className="p-8 animate-fade-in delay-1200">
          <h2 className="text-4xl font-bold text-center mb-8 text-primary">
            Our Partnership Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4 animate-bounce-slow">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">
                Inquiry & Discovery
              </h3>
              <p className="text-muted-foreground">
                Submit your interest and we'll connect to understand your needs.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4 animate-bounce-slow delay-100">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">
                Proposal & Agreement
              </h3>
              <p className="text-muted-foreground">
                We'll craft a tailored proposal and finalize the partnership
                terms.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold mb-4 animate-bounce-slow delay-200">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">
                Collaboration & Growth
              </h3>
              <p className="text-muted-foreground">
                Begin our journey together, focusing on mutual success and
                impact.
              </p>
            </div>
          </div>
        </MorphicCard>

        {/* Call to Action Section */}
        <MorphicCard className="p-8 text-center animate-fade-in delay-1500">
          <h2 className="text-4xl font-bold mb-4 text-primary">
            Ready to Make an Impact?
          </h2>
          <p className="text-lg text-muted-foreground mb-6">
            We are always looking for like-minded organizations to collaborate
            with. Reach out today!
          </p>
          <Button
            asChild
            size="lg"
            className="btn-hover-lift animate-bounce-slow delay-1600"
          >
            <Link href="/contact">Contact Our Partnership Team</Link>
          </Button>
        </MorphicCard>
      </div>
    </div>
  );
}
