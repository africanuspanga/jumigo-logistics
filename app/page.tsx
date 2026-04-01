import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import IndustryCard from "@/components/IndustryCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import Link from "next/link";
import Image from "next/image";
import {
  Ship,
  Truck,
  FileText,
  PackageCheck,
  BadgeCheck,
  Clock,
  Users,
  Handshake,
  Scale,
  Factory,
  HardHat,
  Car,
  ShoppingCart,
  Pickaxe,
  User,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jumigo Logistics Tanzania - Clearing & Forwarding Services",
  description:
    "Your trusted partner for import and export logistics in Tanzania. Fast, reliable clearing and forwarding at ports, airports, and borders.",
};

const services = [
  {
    icon: Ship,
    title: "Clearing and Forwarding",
    description:
      "Efficient handling of import and export cargo at ports, airports, and border points.",
  },
  {
    icon: Truck,
    title: "Transportation Services",
    description:
      "Reliable cargo transportation via road, rail, marine, and air.",
  },
  {
    icon: FileText,
    title: "Customs Documentation and Advisory",
    description:
      "Expert support in tariff classification, tax assessment, and compliance.",
  },
  {
    icon: PackageCheck,
    title: "Cargo Handling and Supply",
    description:
      "End to end logistics including packaging, loading, and supply services.",
  },
];

const whyChooseUs = [
  { icon: BadgeCheck, text: "Licensed Customs Clearing Agent" },
  { icon: Users, text: "Established local expertise in Tanzania logistics" },
  { icon: Clock, text: "Fast cargo clearance to reduce storage costs" },
  { icon: Handshake, text: "Experienced and professional team" },
  { icon: Scale, text: "Strong relationships with ports and authorities" },
  { icon: BadgeCheck, text: "Reliable and transparent service" },
];

const industries = [
  {
    icon: Factory,
    title: "Manufacturing and Industrial Goods",
    description: "Supporting importation of raw materials and machinery.",
  },
  {
    icon: HardHat,
    title: "Construction and Equipment Imports",
    description: "Handling heavy equipment, vehicles, and building materials.",
  },
  {
    icon: Car,
    title: "Automotive and Vehicle Imports",
    description:
      "Clearing and transporting vehicles including saloon cars, trucks, and buses.",
  },
  {
    icon: ShoppingCart,
    title: "Retail and Consumer Goods",
    description: "Facilitating import of goods for wholesalers and retailers.",
  },
  {
    icon: Pickaxe,
    title: "Mining and Heavy Equipment",
    description: "Managing logistics for large scale industrial cargo.",
  },
  {
    icon: User,
    title: "Individual Importers and Businesses",
    description: "Helping individuals import goods efficiently and cost effectively.",
  },
];

const testimonials = [
  {
    name: "Raphael Msauya",
    quote:
      "Jumigo handled my import process smoothly and professionally. Everything was delivered on time.",
  },
  {
    name: "Kareem Ramadhani",
    quote:
      "Very reliable clearing agent. They helped reduce my port charges significantly.",
  },
  {
    name: "Salmi Ahmed",
    quote: "Excellent communication and fast service. Highly recommended.",
  },
  {
    name: "Lucy Gebra",
    quote: "Professional team with deep knowledge of customs procedures.",
  },
  {
    name: "John Kimaro",
    quote: "They made importing goods stress free and efficient.",
  },
];

const ports = [
  { name: "Dar es Salaam", image: "/images/dar harbor.jpg" },
  { name: "Tanga", image: "/images/tanga harbor.jpg" },
  { name: "Mtwara", image: "/images/MTWARA-port.jpg" },
];

const leaders = [
  {
    name: "JOHN ONESMO",
    role: "DIRECTOR",
    phones: ["+255 784 956 595", "+255 655 956 595"],
    email: "john@jumigologistics.co.tz",
    address: "P.O.BOX 22633 Dar es Salaam, Tanzania",
    image: "/Leader ship images/John Onesmo - Director-Photoroom.png",
  },
  {
    name: "JOHANES RUTACHEKWA",
    role: "CEO",
    phones: ["+255 746 466 466", "+255 678 654 611"],
    email: "johanes@jumigologistics.co.tz",
    address: "P.O.BOX 22633 Dar es Salaam, Tanzania",
    image: "/Leader ship images/Johanes Rutachekwa-Photoroom.png",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        title="Your Trusted Partner in Import"
        subtitle="Jumigo Logistics Tanzania Limited provides professional clearing and forwarding services across ports, airports, and borders in Tanzania."
        backgroundImage="/images/Hero-image.jpg"
        height="full"
        ctas={[
          { label: "Request a Quote", href: "/contact" },
          { label: "Contact Us", href: "/contact", variant: "outline" },
        ]}
      />

      {/* About Preview */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
                About Us
              </span>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
                Reliable Clearing and Forwarding in Tanzania
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-600">
                Jumigo Logistics (T) Limited is a Tanzanian owned logistics
                company established in 2017. The company specializes in clearing
                and forwarding services for both imports and exports, ensuring
                smooth cargo movement from ports and airports to final
                destinations across Tanzania.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                With a licensed customs agency approval obtained in 2021, the
                company operates with professionalism, efficiency, and strong
                knowledge of customs procedures. Our experienced team ensures
                that goods are cleared quickly, minimizing delays, storage
                charges, and unnecessary costs.
              </p>
              <Link
                href="/about"
                className="mt-6 inline-block rounded-full bg-[#0066cc] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004e92]"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl bg-[#e6f2ff]" />
              <div className="relative overflow-hidden rounded-2xl">
                <Image
                  src="/images/male-entrepreneur-analyzing-stock-products-orders-doing-inventory-laptop-warehouse-young-man-using-logistics-financial-planning-send-merchandise-development-handheld-shot.jpg"
                  alt="Jumigo Logistics team"
                  width={800}
                  height={600}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-[#f8fafc] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              What We Do
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Our Services
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Comprehensive logistics solutions tailored to move your cargo
              safely and efficiently.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <ServiceCard
                key={s.title}
                icon={s.icon}
                title={s.title}
                description={s.description}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-block rounded-full border-2 border-[#0066cc] px-6 py-3 text-sm font-semibold text-[#0066cc] transition hover:bg-[#0066cc] hover:text-white"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Ports We Operate In */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              Coverage
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Ports We Operate In
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              We provide clearing and forwarding services across major Tanzanian
              sea ports.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {ports.map((port) => (
              <div
                key={port.name}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={port.image}
                    alt={port.name}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#001a33]/70 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-xl font-bold text-white">
                      {port.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="relative overflow-hidden bg-[#f8fafc] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/aerial-view-cargo-ship-cargo-container-harbor.jpg"
                alt="Cargo operations"
                width={800}
                height={600}
                className="h-auto w-full object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
                Why Jumigo
              </span>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
                Why Choose Us
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {whyChooseUs.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
                  >
                    <div className="rounded-lg bg-[#e6f2ff] p-2 text-[#0066cc]">
                      <item.icon size={22} strokeWidth={1.5} />
                    </div>
                    <p className="text-sm font-medium text-slate-800">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Preview */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              Sectors
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Industries We Serve
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              From manufacturing to individual importers, we deliver logistics
              solutions that work.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => (
              <IndustryCard
                key={ind.title}
                icon={ind.icon}
                title={ind.title}
                description={ind.description}
              />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/industries"
              className="inline-block rounded-full border-2 border-[#0066cc] px-6 py-3 text-sm font-semibold text-[#0066cc] transition hover:bg-[#0066cc] hover:text-white"
            >
              Explore Industries
            </Link>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="bg-[#f8fafc] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              Our Team
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Company Leadership
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Meet the experienced leaders guiding Jumigo Logistics.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {leaders.map((leader) => (
              <div
                key={leader.name}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative h-80 w-full bg-gradient-to-br from-[#f0f8ff] to-white md:h-96">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    className="object-contain object-center"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-xl font-bold text-slate-900">
                    {leader.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#0066cc]">
                    {leader.role}
                  </p>
                  <div className="mt-4 space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Phone size={16} className="text-[#0066cc]" />
                      <span>{leader.phones.join(" / ")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-[#0066cc]" />
                      <span>{leader.email}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={16} className="mt-0.5 text-[#0066cc]" />
                      <span>{leader.address}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="relative bg-white py-16 md:py-24"
        style={{
          backgroundImage: "url('/images/shipping-containers-being-loaded-by-crane-port.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-white/90" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="mb-10 text-center md:mb-14">
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.name} name={t.name} quote={t.quote} />
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {testimonials.slice(3).map((t) => (
              <TestimonialCard key={t.name} name={t.name} quote={t.quote} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Move Your Cargo Without Delays?"
        description="Let Jumigo Logistics handle your clearing and forwarding needs with professionalism and speed."
        primaryLabel="Get a Quote"
        primaryHref="/contact"
        secondaryLabel="Call Now"
        secondaryHref="tel:+255784956595"
        backgroundImage="/images/aerial-view-container-cargo-ship-sea.jpg"
      />
    </>
  );
}
