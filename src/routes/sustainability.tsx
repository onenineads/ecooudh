import { createFileRoute, Link } from "@tanstack/react-router";
import { Trees, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, PageHero, Reveal } from "@/components/site/primitives";
import { useLocale } from "@/i18n/locale";
import { sustainabilityImages } from "@/lib/images";
import { seo } from "@/lib/seo";
import { usePageContent } from "@/lib/use-page-content";

export const Route = createFileRoute("/sustainability")({
  head: () => seo("Sustainability & Traceability", "EcoOudh's community-centred agroforestry model for responsible agarwood in Northeast India."),
  component: Sustainability,
});

function Sustainability() {
  const { t } = useLocale();
  const c = usePageContent("page_sustainability");
  const stagePhotos = [sustainabilityImages.stage1, sustainabilityImages.stage2, sustainabilityImages.stage3, sustainabilityImages.stage4];
  const stages = [1, 2, 3, 4].map((n, i) => ({
    title: c[`stage${n}Title` as keyof typeof c],
    text: c[`stage${n}Text` as keyof typeof c],
    image: c[`stage${n}Image` as keyof typeof c] || stagePhotos[i] || sustainabilityImages.hero,
  }));
  const fallback = [sustainabilityImages.card1, sustainabilityImages.card2, sustainabilityImages.card3];
  const cards = [1, 2, 3].map((n, i) => ({
    title: c[`card${n}Title` as keyof typeof c],
    points: c[`card${n}Points` as keyof typeof c].split("\n").map((x) => x.trim()).filter(Boolean),
    image: c[`card${n}Image` as keyof typeof c] || fallback[i] || sustainabilityImages.card1,
  }));
  return (
    <>
      <PageHero eyebrow={c.heroLabel} title={c.heroTitle} text={c.heroText} image={c.heroImage || sustainabilityImages.hero} crumbs={[{ label: t.nav.sustainability }]} />

      <section className="container-site section-y">
        <Reveal className="mx-auto max-w-4xl text-center">
          <Eyebrow tone="bronze" className="justify-center">{c.modelLabel}</Eyebrow>
          <h2 className="display-md mt-5">{c.modelTitle}</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s, i) => {
            return (
              <Reveal key={i} delay={i * 90}>
                <img src={s.image} alt={s.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" width={800} height={600} />
                <p className="eyebrow mt-5 text-bronze">Stage 0{i + 1}</p>
                <h3 className="mt-2 text-lg font-medium">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-muted/40">
        <div className="container-site section-y">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow tone="bronze" className="justify-center">{c.impactLabel}</Eyebrow>
            <h2 className="display-md mt-5">{c.impactTitle}</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {cards.map((card, i) => {
              const CardIcon = [TrendingUp, Trees, Users][i] ?? Trees;
              return (
                <Reveal key={i} delay={i * 90} className="overflow-hidden rounded-2xl border bg-background p-4 shadow-sm">
                  <img src={card.image} alt={card.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" width={800} height={600} />
                  <h3 className="mt-6 flex items-center gap-2.5 px-2 text-xl font-semibold">
                    <CardIcon className="size-5 shrink-0 text-bronze" strokeWidth={1.5} aria-hidden />
                    <span>{card.title}</span>
                  </h3>
                  <ul className="mt-4 list-disc space-y-2 px-2 pb-4 pl-7 text-sm leading-relaxed text-muted-foreground">
                    {card.points.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-site section-y grid gap-10 lg:grid-cols-2">
        <Reveal><h2 className="display-lg">{c.traceTitle}</h2></Reveal>
        <Reveal delay={100}>
          <p className="prose-body text-muted-foreground">{c.traceText}</p>
          <Button asChild variant="dark" size="xl" className="mt-8"><Link to="/contact">{c.traceButton}</Link></Button>
        </Reveal>
      </section>
    </>
  );
}
