import Link from "next/link";

interface CTASectionProps {
  title: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  backgroundImage?: string;
}

export default function CTASection({
  title,
  description,
  primaryLabel = "Get a Quote",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
  backgroundImage,
}: CTASectionProps) {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-[#003366] to-[#004e92] py-16 md:py-20"
      style={
        backgroundImage
          ? {
              backgroundImage: `url('${backgroundImage}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {backgroundImage && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/90 to-[#004e92]/90" />
      )}
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0080ff]/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#0080ff]/20 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-4 text-center md:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-white md:text-3xl lg:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-100 md:text-lg">
            {description}
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={primaryHref}
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#003366] shadow transition hover:bg-slate-100"
          >
            {primaryLabel}
          </Link>
          {secondaryLabel && secondaryHref && (
            <Link
              href={secondaryHref}
              className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#003366]"
            >
              {secondaryLabel}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
