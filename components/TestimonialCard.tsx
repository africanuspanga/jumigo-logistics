import { Quote } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  quote: string;
}

export default function TestimonialCard({
  name,
  quote,
}: TestimonialCardProps) {
  return (
    <div className="relative rounded-2xl bg-white p-6 shadow-sm md:p-8">
      <Quote
        size={32}
        className="absolute right-6 top-6 text-[#e6f2ff]"
        strokeWidth={1.5}
      />
      <p className="relative z-10 mb-5 text-sm leading-relaxed text-slate-600">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0066cc] text-sm font-semibold text-white">
          {name
            .split(" ")
            .map((n) => n[0])
            .join("")}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">{name}</p>
          <p className="text-xs text-slate-500">Client</p>
        </div>
      </div>
    </div>
  );
}
