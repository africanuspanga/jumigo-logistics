import { LucideIcon } from "lucide-react";

interface IndustryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function IndustryCard({
  icon: Icon,
  title,
  description,
}: IndustryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md md:p-8">
      <div className="absolute left-0 top-0 h-1 w-0 bg-[#0066cc] transition-all duration-300 group-hover:w-full" />
      <div className="mb-5 inline-flex rounded-full bg-[#f0f8ff] p-3 text-[#0066cc]">
        <Icon size={26} strokeWidth={1.5} />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}
