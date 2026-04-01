import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import CTASection from "@/components/CTASection";
import { Phone, Mail, MapPin, Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Jumigo Logistics for quotes and logistics support in Dar es Salaam, Tanzania.",
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Jumigo Logistics"
        backgroundImage="/images/global-shipping-logistics-sunset-with-airplane-trucks.jpg"
        height="medium"
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Contact Info */}
            <div className="space-y-8 lg:col-span-1">
              <div>
                <span className="text-sm font-semibold uppercase tracking-wide text-[#0066cc]">
                  Get In Touch
                </span>
                <h2 className="mt-3 text-2xl font-bold text-slate-900 md:text-3xl">
                  Contact Details
                </h2>
                <p className="mt-3 text-sm text-slate-600">
                  Reach out to us for quotes, inquiries, or logistics support.
                  We are ready to move your cargo.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-[#e6f2ff] p-2.5 text-[#0066cc]">
                    <MapPin size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Address
                    </p>
                    <p className="text-sm text-slate-600">
                      P.O. Box 22633
                      <br />
                      Dar es Salaam, Tanzania
                    </p>
                    <p className="text-sm text-slate-600">
                      Samora Avenue, near NBC Bank
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-[#e6f2ff] p-2.5 text-[#0066cc]">
                    <Phone size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Phone
                    </p>
                    <p className="text-sm text-slate-600">+255 784 956 595</p>
                    <p className="text-sm text-slate-600">+255 678 654 611</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-[#e6f2ff] p-2.5 text-[#0066cc]">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Email
                    </p>
                    <p className="text-sm text-slate-600">
                      info@jumigologistics.co.tz
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-[#e6f2ff] p-2.5 text-[#0066cc]">
                    <Landmark size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      Bank Details
                    </p>
                    <p className="text-sm text-slate-600">NBC Bank</p>
                    <p className="text-sm text-slate-600">
                      TSH Account: 011174008272
                    </p>
                    <p className="text-sm text-slate-600">
                      USD Account: 011105018946
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Speak with our team today and move your cargo with confidence."
        primaryLabel="Call Now"
        primaryHref="tel:+255784956595"
      />
    </>
  );
}
