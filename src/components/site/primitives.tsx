import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/i18n/locale";

export function Reveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(immediate);
  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px 10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);
  return (
    <div ref={ref} data-shown={shown} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, tone = "gold", className }: { children: ReactNode; tone?: "gold" | "bronze"; className?: string }) {
  return (
    <p className={cn("eyebrow flex", tone === "gold" ? "text-gold" : "text-bronze", className)}>{children}</p>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  image: string;
  crumbs?: { label: string; to?: string }[];
}) {
  return (
    <section className="relative flex min-h-[64svh] md:min-h-[78svh] items-end overflow-hidden bg-obsidian text-on-dark">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} fetchPriority="high" decoding="sync" />
      <div className="overlay-bottom absolute inset-0" />
      <div className="overlay-hero absolute inset-0 opacity-70" />
      <div className="container-site relative pb-16 pt-40 lg:pb-24">
        {crumbs && <Breadcrumbs items={crumbs} light />}
        <Reveal immediate>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display-lg mt-6 max-w-4xl">{title}</h1>
          {text && <p className="prose-body mt-6 text-on-dark-muted">{text}</p>}
        </Reveal>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items, light }: { items: { label: string; to?: string }[]; light?: boolean }) {
  const { t } = useLocale();
  const all = [{ label: t.common.breadcrumbHome, to: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="mb-5 md:mb-10">
      <ol className={cn("flex flex-wrap items-center gap-2 text-xs", light ? "text-on-dark-muted" : "text-muted-foreground")}>
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="size-3 rtl:rotate-180" aria-hidden />}
            {c.to && i < all.length - 1 ? (
              <Link to={c.to} className="transition-colors hover:text-gold">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className={light ? "text-on-dark" : "text-foreground"}>
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function TextLink({ to, children, light }: { to: string; children: ReactNode; light?: boolean }) {
  return (
    <Link
      to={to}
      className={cn(
        "eyebrow group inline-flex items-center gap-3 border-b pb-2 transition-colors",
        light ? "border-on-dark/30 text-on-dark hover:border-gold hover:text-gold" : "border-obsidian/30 text-obsidian hover:border-bronze hover:text-bronze",
      )}
    >
      {children}
      <span className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" aria-hidden>
        →
      </span>
    </Link>
  );
}
