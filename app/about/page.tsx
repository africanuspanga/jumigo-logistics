import type { Metadata } from "next";
import Hero from "@/components/Hero";
import CTASection from "@/components/CTASection";
import Image from "next/image";
import { Target, Eye, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Jumigo Logistics, a licensed Tanzanian clearing and forwarding company established in 2017.",
};

const values = [
  { icon: Target, title: "Vision", text: "To maintain an image that reflects reliability and professionalism that exceeds customer expectations." },
  { icon: Eye, title: "Mission", text: "To provide efficient and high quality logistics services that satisfy client needs." },
  { icon: Heart, title: "Core Values", text: "Professionalism, Reliability, Efficiency, Customer focus, Integrity." },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Jumigo Logistics Tanzania Limited"
        backgroundImage="/images/cargo-ship-miami-harbor.jpg"
        height="medium"
      />

      {/* Company Story */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
          <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
            Our Story
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Who We Are
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            Jumigo Logistics (T) Limited is a fully Tanzanian owned company
            established on 14 November 2017, with its headquarters located along
            Samora Avenue in Dar es Salaam.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            The company was formed with the objective of providing professional
            clearing and forwarding services across Tanzania. In January 2021,
            the company obtained its official Customs Agent License, allowing it
            to operate fully in compliance with national regulations.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Over the years, Jumigo has successfully handled cargo for multiple
            organizations and individual clients, including regional and
            international partners. The company operates with a strong
            commitment to reliability, professionalism, and customer
            satisfaction.
          </p>
        </div>
      </section>

      {/* Vision / Mission / Values */}
      <section className="bg-[#f8fafc] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mx-auto mb-5 inline-flex rounded-full bg-[#e6f2ff] p-3 text-[#0066cc]">
                  <v.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-slate-900">
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/male-entrepreneur-analyzing-stock-products-orders-doing-inventory-laptop-warehouse-young-man-using-logistics-financial-planning-send-merchandise-development-handheld-shot.jpg"
                alt="Jumigo Logistics professional team"
                width={800}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
                Our People
              </span>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
                Experienced Professionals
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                The company is supported by a team of experienced and skilled
                professionals with strong knowledge of customs procedures and
                logistics operations.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Our people are dedicated to ensuring every shipment is handled
                with care, accuracy, and speed. From documentation to delivery,
                we work as an extension of your business.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Work with a logistics partner you can trust."
        description="Contact us today to get started."
        primaryLabel="Contact Us"
        primaryHref="/contact"
      />
    </>
  );
}
