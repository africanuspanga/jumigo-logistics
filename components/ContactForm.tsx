"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Jumigo Logistics,

My name is ${form.name}.
Email: ${form.email}
Phone: ${form.phone}
Service needed: ${form.service}
Message: ${form.message}`;
    const url = `https://wa.me/255784956595?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm md:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#e6f2ff] text-[#0066cc]">
          <Send size={24} />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-slate-900">
          Message sent via WhatsApp!
        </h3>
        <p className="text-sm text-slate-600">
          Thank you for reaching out. Our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-8"
    >
      <div className="mb-5 grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            required
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Email Address
          </label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"
            placeholder="john@example.com"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Phone Number
          </label>
          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"
            placeholder="+255 000 000 000"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">
            Service Needed
          </label>
          <select
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"
          >
            <option value="">Select a service</option>
            <option value="Clearing and Forwarding">
              Clearing and Forwarding
            </option>
            <option value="Cargo Transportation">Cargo Transportation</option>
            <option value="Customs Documentation">
              Customs Documentation
            </option>
            <option value="Cargo Handling">Cargo Handling</option>
            <option value="Insurance Services">Insurance Services</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      <div className="mb-5">
        <label className="mb-1 block text-sm font-medium text-slate-700">
          Message
        </label>
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"
          placeholder="Tell us about your shipment..."
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[#0066cc] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#004e92]"
      >
        <Send size={18} />
        Send via WhatsApp
      </button>
    </form>
  );
}
