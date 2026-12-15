import { usePageContent } from "@/lib/use-page-content";
import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, PageHero, Reveal, TextLink } from "@/components/site/primitives";
import { useLocale } from "@/i18n/locale";
import { ourStoryImages } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => seo("Our Story", "EcoOudh preserves the authenticity of natural oudh while creating opportunity for indigenous communities in Northeast India."),
  component: About,
});

const PEOPLE = [
  { title: "Cultural and ecological identity of the Mising people", img: ourStoryImages.peopleMising, text: "The Mising are one of Assam's most significant indigenous communities, with a history and culture closely linked to the floodplains of the Brahmaputra. Their stilt-house architecture, weaving traditions and ancestral knowledge of the local ecosystem shape everything they do." },
  { title: "Naga tribes: heritage, craft and community resilience", img: ourStoryImages.peopleNaga, text: "The Naga tribes are renowned for craftsmanship, festivals and strong community governance. Their identity is rooted in forest stewardship, and our work helps strengthen tribe-based enterprises so communities can earn dignified incomes while living in balance with nature." },
  { title: "Strengthening livelihoods for Tripura's Reang communities", img: ourStoryImages.peopleReang, text: "Among Tripura's oldest tribes, the Reang (Bru) community is known for bamboo craft, music and rich cultural expression. Through training and support for agarwood-based micro-enterprises, we help Reang households gain reliable income while reinforcing their cultural identity." },
];

const IMPACT = [
  { title: "Cultivate sustainably", text: "Planting and nurturing agarwood trees with traditional and eco-friendly methods.", img: ourStoryImages.step1 },
  { title: "Learn and harvest", text: "Acquiring skills for sustainable harvesting and natural resin formation.", img: ourStoryImages.step2 },
  { title: "Hand-craft products", text: "Processing raw materials into high-value, artisanal products through skilled craftsmanship.", img: ourStoryImages.step3 },
  { title: "Earn stable income", text: "Gaining access to fair markets and building a secure financial future.", img: ourStoryImages.step4 },
];

function PhotoBand({ image, alt, eyebrow, title, children }: { image: string; alt: string; eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="relative flex min-h-[min(80svh,720px)] items-center overflow-hidden bg-obsidian text-on-dark">
      <img src={image} alt={alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
      <div className="overlay-hero absolute inset-0" />
      <div className="container-site relative py-20">
        <Reveal className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="display-lg mt-6">{title}</h2>
          <div className="mt-6 space-y-5 text-on-dark-muted">{children}</div>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  const { t } = useLocale();
  const hc = usePageContent("page_about");
  const a = t.about;
  return (
    <>
      <PageHero eyebrow={hc.heroLabel} title={hc.heroTitle} text={hc.heroText} image={hc.heroImage || ourStoryImages.hero} crumbs={[{ label: t.nav.about }]} />

      <section className="container-site section-y">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow tone="bronze" className="justify-center">{a.introTitle}</Eyebrow>
          {a.introText.map((p) => <p key={p} className="prose-body mx-auto mt-6 text-muted-foreground">{p}</p>)}
        </Reveal>
      </section>

      <PhotoBand image={hc.rareImage || ourStoryImages.rare} alt="Natural agarwood with rising smoke" eyebrow={hc.rareLabel} title={a.natureTitle}>
        {a.natureText.map((p) => <p key={p} className="prose-body">{p}</p>)}
      </PhotoBand>

      <section className="container-site section-y">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow tone="bronze" className="justify-center">{a.regionTitle}</Eyebrow>
          <h2 className="display-md mt-5">{hc.regionHeading}</h2>
          {a.regionText.map((p) => <p key={p} className="prose-body mx-auto mt-5 text-muted-foreground">{p}</p>)}
        </Reveal>
      </section>

      <section className="container-site pb-14 lg:pb-20">
        <Reveal className="mb-10 max-w-2xl">
          <Eyebrow tone="bronze">{hc.peopleLabel}</Eyebrow>
          <h2 className="display-md mt-5">{a.peopleTitle}</h2>
          <p className="prose-body mt-5 text-muted-foreground">{a.peopleText[0]}</p>
        </Reveal>
        <div className="space-y-14 lg:space-y-20">
          {PEOPLE.map((item, i) => ({ ...item, title: hc[`people${i + 1}Title` as keyof typeof hc] || item.title, text: hc[`people${i + 1}Text` as keyof typeof hc] || item.text, img: hc[`people${i + 1}Image` as keyof typeof hc] || item.img })).map((p, i) => (
            <div key={p.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <img src={p.img} alt={p.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-sm object-cover" width={960} height={720} />
              </Reveal>
              <Reveal delay={100}>
                <h3 className="text-2xl font-medium leading-snug lg:text-3xl">{p.title}</h3>
                <p className="prose-body mt-5 text-muted-foreground">{p.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <PhotoBand image={hc.impactImage || ourStoryImages.impact} alt="Artisan hands holding agarwood" eyebrow={hc.impactLabel} title={hc.impactTitle}>
        <p className="prose-body">{a.peopleText[1]}</p>
      </PhotoBand>

      <section className="container-site section-y">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT.map((item, i) => ({ ...item, title: hc[`step${i + 1}Title` as keyof typeof hc] || item.title, text: hc[`step${i + 1}Text` as keyof typeof hc] || item.text, img: hc[`step${i + 1}Image` as keyof typeof hc] || item.img })).map((s, i) => (
            <Reveal key={s.title} delay={i * 80} className="text-center">
              <img src={s.img} alt={s.title} loading="lazy" decoding="async" className="mx-auto aspect-square w-40 rounded-full object-cover" width={320} height={320} />
              <h3 className="mt-6 text-lg font-medium">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-muted/40">
        <Reveal className="container-site section-y max-w-3xl text-center">
          <Eyebrow tone="bronze" className="justify-center">{a.philosophyTitle}</Eyebrow>
          <p className="display-md mt-6">{a.philosophyText}</p>
          <div className="mt-8"><TextLink to="/products">{a.cta}</TextLink></div>
        </Reveal>
      </section>
    </>
  );
}
