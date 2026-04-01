import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import {
  Ship,
  Truck,
  FileText,
  PackageCheck,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Professional clearing, forwarding, transportation, customs documentation, and cargo handling services.",
};

const services = [
  {
    icon: Ship,
    title: "Clearing and Forwarding Services",
    description:
      "We provide complete clearing services for imports and exports through ports, airports, and border points. Our team ensures timely clearance while minimizing unnecessary costs.",
  },
  {
    icon: Truck,
    title: "Cargo Transportation",
    description:
      "We offer reliable transportation solutions via road transport, rail transport, marine transport, and air cargo.",
  },
  {
    icon: FileText,
    title: "Customs Documentation",
    description:
      "We assist with tariff classification, tax calculations, customs documentation, and regulatory compliance.",
  },
  {
    icon: PackageCheck,
    title: "Cargo Handling and Logistics Support",
    description:
      "Our services include loading and unloading, packaging, container handling, and warehousing coordination.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance Services",
    description:
      "We support clients with cargo insurance arrangements to ensure safety and risk coverage.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        title="Our Logistics Services"
        backgroundImage="/images/industrial-port-container-yard.jpg"
        height="medium"
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              What We Offer
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Comprehensive Logistics Solutions
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              From customs clearance to final delivery, we manage every step of
              your supply chain with professionalism.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard
                key={s.title}
                icon={s.icon}
                title={s.title}
                description={s.description}
              />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need fast and reliable logistics services?"
        description="Request a quote today and let us handle your cargo with care."
        primaryLabel="Request a Quote"
        primaryHref="/contact"
      />
    </>
  );
}
