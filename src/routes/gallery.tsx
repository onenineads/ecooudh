import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Eyebrow, Reveal } from "@/components/site/primitives";
import { ProductLightbox } from "@/components/site/ProductLightbox";
import { seo } from "@/lib/seo";
import { usePageContent } from "@/lib/use-page-content";
import { GALLERY_PHOTOS, parseGalleryPhotos } from "@/lib/gallery-content";
import { homepageQueryOptions } from "@/lib/homepage-query";

export const Route = createFileRoute("/gallery")({
  loader: ({ context }) => context.queryClient.ensureQueryData(homepageQueryOptions()).then(() => undefined),
  head: () => seo("Gallery", "Backyards, resin, distillation and artisans — the world of EcoOudh in pictures."),
  component: Gallery,
});

function Gallery() {
  const content = usePageContent("page_gallery");
  const photos = content.photos ? parseGalleryPhotos(content.photos) : GALLERY_PHOTOS;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxImages = photos.map((p, i) => ({
    src: p.img,
    alt: p.caption || `EcoOudh gallery photo ${i + 1}`,
  }));

  return (
    <>
      <section className="container-site section-y pt-40">
        <Eyebrow tone="bronze">{content.label}</Eyebrow>
        <h1 className="display-lg mt-6">{content.title}</h1>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={`${p.img}-${i}`} delay={(i % 4) * 80}>
              <button
                type="button"
                aria-label={`View gallery photo ${i + 1} full-size`}
                onClick={() => setLightboxIndex(i)}
                className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <img
                  src={p.img}
                  alt={p.caption}
                  loading="lazy"
                  decoding="async"
                  className="img-zoom h-full w-full object-cover"
                />
                <span
                  className="absolute bottom-3 right-3 inline-flex size-8 items-center justify-center border border-on-dark/35 bg-obsidian/60 text-on-dark opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden
                >
                  <Maximize2 className="size-3.5" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <ProductLightbox
        images={lightboxImages}
        open={lightboxIndex !== null}
        index={lightboxIndex ?? 0}
        onOpenChange={(open) => {
          if (!open) setLightboxIndex(null);
        }}
        onIndexChange={setLightboxIndex}
        title={content.title || "EcoOudh Gallery"}
      />
    </>
  );
}
