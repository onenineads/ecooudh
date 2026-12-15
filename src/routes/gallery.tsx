import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, Reveal } from "@/components/site/primitives";
import { seo } from "@/lib/seo";
import { usePageContent } from "@/lib/use-page-content";
import { GALLERY_PHOTOS, parseGalleryPhotos } from "@/lib/gallery-content";
import { homepageQueryOptions } from "@/lib/homepage-query";

export const Route = createFileRoute("/gallery")({
  loader: ({ context }) => context.queryClient.ensureQueryData(homepageQueryOptions()).then(() => undefined),
  head: () => seo("Gallery", "Forests, resin, distillation and artisans — the world of EcoOudh in pictures."),
  component: Gallery,
});

function Gallery() {
  const content = usePageContent("page_gallery");
  const photos = content.photos ? parseGalleryPhotos(content.photos) : GALLERY_PHOTOS;
  return (
    <section className="container-site section-y pt-40">
      <Eyebrow tone="bronze">{content.label}</Eyebrow>
      <h1 className="display-lg mt-6">{content.title}</h1>
      <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((p, i) => (
          <Reveal key={`${p.img}-${i}`} delay={(i % 4) * 80}>
            <figure>
              <div className="aspect-[4/5] overflow-hidden bg-muted"><img src={p.img} alt={p.caption} loading="lazy" decoding="async" className="img-zoom h-full w-full object-cover" /></div>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
