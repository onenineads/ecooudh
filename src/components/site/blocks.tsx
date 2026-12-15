import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PRODUCT_SLUGS, type ProductSlug } from "@/i18n/content";
import { useLocale } from "@/i18n/locale";
import { productImages } from "@/lib/images";
import { Reveal } from "./primitives";
import { usePageContent } from "@/lib/use-page-content";
import { PRODUCT_SECTIONS } from "@/lib/use-site-details";

export function InquiryCTA() {
  const { t } = useLocale();
  return (
    <section className="bg-charcoal text-on-dark">
      <div className="container-site section-y text-center">
        <Reveal>
          <h2 className="display-lg mx-auto mt-8 max-w-3xl">{t.inquiry.title}</h2>
          <p className="prose-body mx-auto mt-6 text-on-dark-muted">{t.inquiry.text}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild variant="gold" size="xl">
              <Link to="/contact" search={{ type: "wholesale" }}>{t.inquiry.cta}</Link>
            </Button>
            <Button asChild variant="outline-light" size="xl">
              <Link to="/contact">{t.inquiry.cta2}</Link>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProductCard({ slug, index, overrides }: { slug: ProductSlug; index: number; overrides?: Record<string, string> | undefined }) {
  const { t } = useLocale();
  const p = t.products[slug];
  const content = usePageContent(PRODUCT_SECTIONS[slug]);
  const name = overrides?.[`item${index + 1}Name`] || p.name;
  const description = overrides?.[`item${index + 1}Description`] || p.short;
  return (
    <Reveal delay={index * 90}>
      <Link to="/products/$slug" params={{ slug }} className="group block">
        <div className="aspect-[4/5] overflow-hidden bg-muted">
          <img
            src={overrides?.[`item${index + 1}Image`] || content.image || productImages[slug]}
            alt={name}
            loading="lazy"
            decoding="async"
            width={960}
            height={1200}
            className="img-zoom h-full w-full object-cover"
          />
        </div>
        <div className="pt-6">
          <p className="eyebrow text-bronze">0{index + 1}</p>
          <h3 className="mt-3 text-xl font-medium">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
          <span className="eyebrow mt-5 inline-flex items-center gap-2 border-b border-obsidian/30 pb-1 transition-colors group-hover:border-bronze group-hover:text-bronze">
            Shop
            <span className="rtl:rotate-180" aria-hidden>→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function ProductGrid({ exclude, overrides }: { exclude?: ProductSlug | undefined; overrides?: Record<string, string> | undefined }) {
  const slugs = PRODUCT_SLUGS.filter((s) => s !== exclude);
  return (
    <div className={`grid grid-cols-1 gap-x-6 gap-y-14 min-[480px]:grid-cols-2 ${slugs.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {slugs.map((s) => (
        <ProductCard key={s} slug={s} index={PRODUCT_SLUGS.indexOf(s)} overrides={overrides} />
      ))}
    </div>
  );
}

export function Split({
  image,
  alt,
  children,
  reverse,
  dark,
}: {
  image: string;
  alt: string;
  children: React.ReactNode;
  reverse?: boolean;
  dark?: boolean;
}) {
  return (
    <section className={dark ? "bg-obsidian text-on-dark" : ""}>
      <div className="container-site section-y grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
        <Reveal className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <div className="aspect-[4/5] overflow-hidden">
            <img src={image} alt={alt} loading="lazy" decoding="async" width={960} height={1200} className="h-full w-full object-cover" />
          </div>
        </Reveal>
        <Reveal className="lg:col-span-5 lg:col-start-8" delay={120}>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
