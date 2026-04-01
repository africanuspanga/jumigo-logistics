import type { Metadata } from "next";
import Hero from "@/components/Hero";
import IndustryCard from "@/components/IndustryCard";
import CTASection from "@/components/CTASection";
import {
  Factory,
  HardHat,
  Car,
  ShoppingCart,
  Pickaxe,
  User,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Logistics solutions for manufacturing, construction, automotive, retail, mining, and individual importers.",
};

const industries = [
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Supporting importation of raw materials and machinery for production facilities across Tanzania.",
  },
  {
    icon: HardHat,
    title: "Construction",
    description:
      "Handling heavy equipment, vehicles, and building materials for construction projects.",
  },
  {
    icon: Car,
    title: "Automotive",
    description:
      "Clearing and transporting vehicles including saloon cars, trucks, and buses.",
  },
  {
    icon: ShoppingCart,
    title: "Retail and Trade",
    description:
      "Facilitating import of goods for wholesalers and retailers.",
  },
  {
    icon: Pickaxe,
    title: "Mining and Heavy Equipment",
    description:
      "Managing logistics for large scale industrial cargo and mining operations.",
  },
  {
    icon: User,
    title: "Individual Importers",
    description:
      "Helping individuals import goods efficiently and cost effectively.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <Hero
        title="Industries We Serve"
        backgroundImage="/images/shipping-containers-being-loaded-by-crane-port.jpg"
        height="medium"
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              Sectors
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Tailored Logistics for Every Industry
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Jumigo Logistics serves a wide range of industries across Tanzania
              and beyond.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <IndustryCard
                key={ind.title}
                icon={ind.icon}
                title={ind.title}
                description={ind.description}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="No matter your industry, we deliver logistics solutions that work."
        description="Contact us today to discuss your specific requirements."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
