import Link from "next/link";

interface CTA {
  label: string;
  href: string;
  variant?: "primary" | "outline";
}

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  height?: "full" | "large" | "medium";
  ctas?: CTA[];
}

export default function Hero({
  title,
  subtitle,
  backgroundImage,
  height = "large",
  ctas,
}: HeroProps) {
  const heightClass =
    height === "full"
      ? "min-h-screen"
      : height === "large"
      ? "min-h-[70vh] md:min-h-[75vh]"
      : "min-h-[50vh] md:min-h-[55vh]";

  return (
    <section
      className={`relative flex items-center ${heightClass}`}
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#001a33]/90 via-[#003366]/80 to-[#004e92]/70" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-20 md:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 text-lg leading-relaxed text-slate-100 md:text-xl">
              {subtitle}
            </p>
          )}
          {ctas && ctas.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {ctas.map((cta, idx) =>
                cta.variant === "outline" ? (
                  <Link
                    key={idx}
                    href={cta.href}
                    className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#003366]"
                  >
                    {cta.label}
                  </Link>
                ) : (
                  <Link
                    key={idx}
                    href={cta.href}
                    className="rounded-full bg-[#0080ff] px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-[#0066cc]"
                  >
                    {cta.label}
                  </Link>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
