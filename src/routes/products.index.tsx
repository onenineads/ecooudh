import { usePageContent } from "@/lib/use-page-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductGrid } from "@/components/site/blocks";
import { Eyebrow, PageHero, Reveal } from "@/components/site/primitives";
import { useLocale } from "@/i18n/locale";
import { productsHeroImage } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/products/")({
  head: () =>
    seo("Our Oudh — The Collection", "Explore EcoOudh agarwood chips, agarwood oil, incense sticks and mukhallat blends, made from naturally formed oudh."),
  component: Products,
});

function Products() {
  const { t } = useLocale();
  const hc = usePageContent("page_products");
  const p = t.productsPage;
  return (
    <>
      <PageHero eyebrow={hc.heroLabel} title={hc.heroTitle} text={hc.heroText} image={hc.heroImage || productsHeroImage} crumbs={[{ label: t.nav.products }]} />
      <section className="container-site section-y grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Eyebrow tone="bronze">{p.eyebrow}</Eyebrow>
          <h2 className="display-md mt-6">{p.introTitle}</h2>
        </Reveal>
        <Reveal className="lg:col-span-6 lg:col-start-7" delay={100}>
          {p.introText.map((x) => <p key={x} className="prose-body mb-6 text-muted-foreground">{x}</p>)}
        </Reveal>
      </section>
      <section className="container-site pb-24 lg:pb-32">
        <ProductGrid />
      </section>
    </>
  );
}
