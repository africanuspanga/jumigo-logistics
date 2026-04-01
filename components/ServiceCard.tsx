import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#4da6ff]/30 hover:shadow-md md:p-8">
      <div className="mb-5 inline-flex rounded-xl bg-[#e6f2ff] p-3 text-[#0066cc] transition group-hover:bg-[#0066cc] group-hover:text-white">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <h3 className="mb-3 text-xl font-semibold text-slate-900">{title}</h3>
      <p className="text-sm leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}
