import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Flame, MapPin, Maximize2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid } from "@/components/site/blocks";
import { ProductLightbox } from "@/components/site/ProductLightbox";
import { WhatsAppAction } from "@/components/site/WhatsAppFloat";
import { Breadcrumbs, Eyebrow, Reveal } from "@/components/site/primitives";
import { dictionaries, PRODUCT_SLUGS, type ProductSlug } from "@/i18n/content";
import { useLocale } from "@/i18n/locale";
import { productGalleries } from "@/lib/images";
import { seo } from "@/lib/seo";
import { usePageContent } from "@/lib/use-page-content";
import { PRODUCT_SECTIONS } from "@/lib/use-site-details";
import { PRODUCT_COLLECTIONS, parseProductVariants } from "@/lib/product-content";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    if (!PRODUCT_SLUGS.includes(params.slug as ProductSlug)) throw notFound();
    return { slug: params.slug as ProductSlug };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [...seo("Unavailable Product", "This EcoOudh product is unavailable.").meta, { name: "robots", content: "noindex" }] };
    const p = dictionaries.en.products[loaderData.slug];
    return seo(p.name, `${p.short} Naturally formed agarwood from Northeast India by EcoOudh.`);
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useLoaderData();
  const { t } = useLocale();
  const p = t.products[slug];
  const hc = usePageContent(PRODUCT_SECTIONS[slug]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [collectionLightboxIndex, setCollectionLightboxIndex] = useState<number | null>(null);
  useEffect(() => {
    setSelectedImage(0);
    setLightboxOpen(false);
    setCollectionLightboxIndex(null);
  }, [slug]);
  const sources = [hc.image, hc.secondaryImage, hc.galleryImage3, hc.galleryImage4];
  const gallery = productGalleries[slug].map((fallback, index) => ({
    src: sources[index]?.trim() || fallback,
    alt: `${p.name} · photo ${index + 1}`,
  }));
  const selected = gallery[selectedImage] ?? gallery[0];
  const collectionField = slug === "agarwood-chips" ? "chipVariants" : "collectionItems";
  const parsedVariants = parseProductVariants((hc as Record<string, string>)[collectionField] ?? "[]");
  const collectionItems = parsedVariants.length > 0 ? parsedVariants : PRODUCT_COLLECTIONS[slug];
  if (!selected) return null;
  const moveGallery = (direction: -1 | 1) => {
    setSelectedImage((current) => (current + direction + gallery.length) % gallery.length);
  };

  return (
    <>
      <section className="relative isolate flex min-h-[85svh] flex-col justify-end overflow-hidden bg-obsidian text-on-dark md:min-h-[90svh]">
        <button
          type="button"
          aria-label={`Open full-size ${p.name} photo ${selectedImage + 1}`}
          aria-haspopup="dialog"
          onClick={() => setLightboxOpen(true)}
          className="group absolute inset-0 z-0 h-full w-full cursor-zoom-in p-0 focus-visible:outline-none"
        >
          <img
            key={selected.src}
            src={selected.src}
            alt={selected.alt}
            width={1920}
            height={1200}
            fetchPriority="high"
            decoding="sync"
            className="h-full w-full object-cover object-center transition-opacity duration-500"
          />
          <span
            className="absolute bottom-6 right-5 hidden items-center gap-2 border border-on-dark/35 bg-obsidian/65 px-3 py-2 text-[11px] uppercase tracking-[0.2em] text-on-dark backdrop-blur-sm transition-colors group-hover:border-gold group-hover:text-gold sm:bottom-10 sm:right-10 lg:inline-flex"
            aria-hidden
          >
            <Maximize2 className="size-3.5" />
            Zoom
          </span>
        </button>
        <div className="overlay-hero pointer-events-none absolute inset-0" />
        <div className="overlay-bottom pointer-events-none absolute inset-0" />
        <div className="container-site pointer-events-none relative z-10 flex min-h-[85svh] flex-col justify-end gap-8 pb-8 pt-28 md:min-h-[90svh] md:gap-10 md:pb-14 md:pt-36">
          <div className="pointer-events-auto">
            <Breadcrumbs light items={[{ label: t.nav.products, to: "/products" }, { label: p.name }]} />
          </div>
          <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
            <Reveal immediate className="pointer-events-auto lg:col-span-7">
              <Eyebrow>{p.tagline}</Eyebrow>
              <h1 className="display-xl mt-4 max-w-3xl">{p.name}</h1>
              {hc.price.trim() && <p className="mt-4 text-lg font-medium tracking-wide text-gold">{hc.price}</p>}
              <p className="prose-body mt-5 max-w-xl text-on-dark-muted">{p.short}</p>
              <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                <WhatsAppAction
                  label="Shop"
                  message={`Hello EcoOudh, I would like to know more about ${p.name}. Please share the product details.`}
                  className="w-full sm:w-auto"
                />
              </div>
            </Reveal>
            <div className="pointer-events-auto w-full lg:col-span-5 lg:justify-self-end">
              <div className="mb-3 flex items-center justify-between text-on-dark-muted">
                <span className="eyebrow">Product gallery</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs tabular-nums tracking-[0.15em]">0{selectedImage + 1} / 0{gallery.length}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label="Previous gallery image"
                      onClick={() => moveGallery(-1)}
                      className="inline-flex size-7 items-center justify-center border border-on-dark/25 bg-obsidian/50 text-on-dark transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronLeft className="size-3.5" aria-hidden />
                    </button>
                    <button
                      type="button"
                      aria-label="Next gallery image"
                      onClick={() => moveGallery(1)}
                      className="inline-flex size-7 items-center justify-center border border-on-dark/25 bg-obsidian/50 text-on-dark transition-colors hover:border-gold hover:text-gold"
                    >
                      <ChevronRight className="size-3.5" aria-hidden />
                    </button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Product photo gallery">
                {gallery.map((photo, index) => (
                  <button
                    key={`${photo.src}-${index}`}
                    type="button"
                    aria-label={`Open ${p.name} photo ${index + 1} in lightbox`}
                    aria-pressed={selectedImage === index}
                    onClick={() => {
                      setSelectedImage(index);
                      setLightboxOpen(true);
                    }}
                    className={`group relative aspect-square w-full overflow-hidden border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                      selectedImage === index
                        ? "border-gold ring-1 ring-gold"
                        : "border-on-dark/30 opacity-75 hover:border-on-dark/70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={240}
                      height={240}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {selectedImage === index && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gold" aria-hidden />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-14 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow tone="bronze">A closer look</Eyebrow>
            <h2 className="display-md mt-5">Craft &amp; character</h2>
          </Reveal>
          <Reveal className="space-y-6 lg:col-span-7 lg:col-start-6" delay={100}>
            {p.intro.map((paragraph) => (
              <p key={paragraph} className="prose-body text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
        <dl className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-3 md:mt-16 md:gap-10 md:pt-12 lg:gap-12">
          {p.details.map((detail, index) => {
            const Icon = [MapPin, Flame, Sparkles][index] ?? Sparkles;
            return (
              <Reveal key={detail.title} delay={index * 80}>
                <div>
                  <dt className="flex items-center gap-2.5 eyebrow text-bronze">
                    <Icon className="size-3.5 shrink-0" aria-hidden />
                    <span>{detail.title}</span>
                  </dt>
                  <dd className="mt-3.5 max-w-sm text-sm leading-relaxed text-foreground/90">{detail.text}</dd>
                </div>
              </Reveal>
            );
          })}
        </dl>
      </section>

      {collectionItems.length > 0 && (
        <section className="bg-muted/35 py-20 md:py-28">
          <div className="container-site">
            <Reveal className="mb-12 flex flex-col justify-between gap-4 border-b border-border/70 pb-8 md:flex-row md:items-end">
              <div>
                <Eyebrow tone="bronze">Inside the collection</Eyebrow>
                <h2 className="display-md mt-4">
                  {slug === "agarwood-chips" ? "Explore the available types." : "Explore the collection."}
                </h2>
              </div>
              <p className="eyebrow text-muted-foreground">
                {String(collectionItems.length).padStart(2, "0")}{" "}
                {collectionItems.length === 1 ? "Variety" : "Varieties"}
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {collectionItems.map((variant, index) => (
                <Reveal key={`${variant.name}-${index}`} delay={(index % 4) * 60}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-border/75 bg-background transition-all duration-300 hover:border-bronze/50 hover:shadow-sm">
                    {variant.image && (
                      <button
                        type="button"
                        aria-label={`View ${variant.name} full-size`}
                        onClick={() => setCollectionLightboxIndex(index)}
                        className="relative aspect-square w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        <img
                          src={variant.image}
                          alt={variant.name}
                          loading="lazy"
                          decoding="async"
                          width={720}
                          height={720}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <span
                          className="absolute bottom-2.5 right-2.5 inline-flex size-7 items-center justify-center rounded-sm border border-on-dark/35 bg-obsidian/60 text-on-dark opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                          aria-hidden
                        >
                          <Maximize2 className="size-3" />
                        </span>
                      </button>
                    )}
                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <p className="eyebrow text-[10px] text-bronze">{String(index + 1).padStart(2, "0")}</p>
                      <h3 className="mt-2 text-base font-medium tracking-tight">{variant.name}</h3>
                      {variant.price && <p className="mt-1.5 text-xs text-bronze">{variant.price}</p>}
                      {variant.description && (
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{variant.description}</p>
                      )}
                      <div className="mt-auto pt-4">
                        <WhatsAppAction
                          label="Inquire"
                          variant="outline-dark"
                          size="sm"
                          className="h-9 w-full text-[11px]"
                          message={`Hello EcoOudh, I would like to know more about ${p.name} — ${variant.name}. Please share the details.`}
                        />
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-site section-y">
        <Reveal className="mb-12">
          <Eyebrow tone="bronze">{t.common.related}</Eyebrow>
          <h2 className="display-md mt-5">{t.common.relatedTitle}</h2>
        </Reveal>
        <ProductGrid exclude={slug} />
      </section>

      <ProductLightbox
        images={gallery}
        open={lightboxOpen}
        index={selectedImage}
        onOpenChange={setLightboxOpen}
        onIndexChange={setSelectedImage}
        title={p.name}
      />

      {collectionItems.some((item) => item.image) && (
        <ProductLightbox
          images={collectionItems.map((item) => ({ src: item.image, alt: item.name }))}
          open={collectionLightboxIndex !== null}
          index={collectionLightboxIndex ?? 0}
          onOpenChange={(open) => {
            if (!open) setCollectionLightboxIndex(null);
          }}
          onIndexChange={setCollectionLightboxIndex}
          title={`${p.name} collection`}
        />
      )}
    </>
  );
}
