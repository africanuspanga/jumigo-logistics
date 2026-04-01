import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/industries", label: "Industries" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Clearing and Forwarding",
  "Cargo Transportation",
  "Customs Documentation",
  "Cargo Handling",
  "Insurance Services",
];

export default function Footer() {
  return (
    <footer className="bg-[#001a33] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="relative h-14 w-44 md:h-16 md:w-52">
              <Image
                src="/logo.png"
                alt="Jumigo Logistics"
                fill
                className="object-contain brightness-0 invert"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Your trusted partner for import and export logistics in Tanzania.
              Fast, reliable clearing and forwarding services.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-base font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-base font-semibold">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-slate-300">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-base font-semibold">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#4da6ff]" />
                <span>
                  P.O. Box 22633, Dar es Salaam, Tanzania
                  <br />
                  Samora Avenue, near NBC Bank
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Phone size={18} className="shrink-0 text-[#4da6ff]" />
                <span>+255 784 956 595</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-300">
                <Mail size={18} className="shrink-0 text-[#4da6ff]" />
                <span>info@jumigologistics.co.tz</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          © 2026{" "}
          <a
            href="https://www.driftmark.co.tz/"
            className="text-slate-400 no-underline transition hover:text-white"
          >
            Jumigo Logistics (T) Limited. All rights reserved.
          </a>
        </div>
      </div>
    </footer>
  );
}
