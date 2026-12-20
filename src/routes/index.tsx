import { useSuspenseQuery } from "@tanstack/react-query";
import { homepageQueryOptions } from "@/lib/homepage-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Coins, Droplets, Flame, Globe, HeartHandshake, Leaf, Sparkles, Sprout, Trees } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductGrid, Split } from "@/components/site/blocks";
import { ReelsSection } from "@/components/site/ReelsSection";
import { WhatsAppAction } from "@/components/site/WhatsAppFloat";
import { Eyebrow, Reveal, TextLink } from "@/components/site/primitives";
import { images } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(homepageQueryOptions()).then(() => undefined),
  head: () =>
    seo(
      "The True Essence of Oudh",
      "EcoOudh offers naturally formed agarwood chips, oil, incense sticks and mukhallat blends grown by farmers in Northeast India.",
    ),
  component: Home,
});

export const GALLERY = [
  { img: images.gallery1, alt: "Backyards of Northeast India" },
  { img: images.gallery2, alt: "Resin-rich agarwood" },
  { img: images.gallery3, alt: "Distilled oudh oil" },
  { img: images.gallery4, alt: "Artisan hands" },
  { img: images.gallery5, alt: "Oud smoke" },
];

function Home() {
  const { data: c } = useSuspenseQuery(homepageQueryOptions());
  const heroSlides = [
    {
      src: c.hero.image || images.hero,
      alt: c.hero.imageDescription,
      eyebrow: c.hero.text1,
      title: c.hero.text2,
      text: c.hero.text3,
      cta: c.hero.text4,
      to: "/products" as const,
    },
    {
      src: images.ourStory,
      alt: c.story.imageDescription,
      eyebrow: c.story.text1,
      title: c.story.text2,
      text: c.story.text3,
      cta: c.story.text5,
      to: "/about" as const,
    },
    {
      src: images.homeSustainability,
      alt: c.sustainability.imageDescription,
      eyebrow: c.sustainability.text1,
      title: c.sustainability.text2,
      text: "Community-led agroforestry across Nagaland, with replanting initiatives for every harvest and a lasting pledge to responsible cultivation.",
      cta: "Explore Sustainability",
      to: "/sustainability" as const,
    },
  ];
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroSlides.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <>
      {/* 01 Hero */}
      <section className="relative flex min-h-[88svh] items-center md:min-h-svh overflow-hidden bg-obsidian text-on-dark">
        {heroSlides.map((slide, index) => {
          const active = index === heroIndex;
          return (
            <img
              key={`${slide.src}-${index}`}
              src={slide.src}
              alt={index === 0 ? slide.alt : ""}
              aria-hidden={index !== 0}
              width={1920}
              height={1088}
              fetchPriority={index === 0 ? "high" : "low"}
              loading="eager"
              decoding={index === 0 ? "sync" : "async"}
              className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-[3000ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[opacity] ${
                active ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}
        <div className="overlay-hero absolute inset-0" />
        <div className="container-site relative pb-24 pt-28 md:py-32">
          <Reveal immediate className="grid max-w-3xl">
            {heroSlides.map((slide, index) => {
              const active = index === heroIndex;
              return (
                <div
                  key={`${slide.eyebrow}-${index}`}
                  aria-hidden={!active}
                  className={`col-start-1 row-start-1 transition-opacity duration-[1800ms] ease-[cubic-bezier(0.4,0,0.2,1)] will-change-[opacity] ${
                    active ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                >
                  <Eyebrow>{slide.eyebrow}</Eyebrow>
                  <h1 className="display-xl mt-8">{slide.title}</h1>
                  <p className="prose-body mt-8 text-lg text-on-dark-muted">{slide.text}</p>
                  <div className="mt-12">
                    <Button asChild variant="gold" size="xl" tabIndex={active ? undefined : -1}>
                      <Link to={slide.to}>{slide.cta}</Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-on-dark-muted md:bottom-8" aria-hidden="true">
          <span className="eyebrow text-[10px]">Scroll</span>
          <span className="scroll-line h-8 w-px bg-gold/80" />
        </div>
      </section>

      {/* 02 Welcome */}
      <section className="container-site section-y text-center">
        <Reveal className="mx-auto max-w-3xl">
          <Eyebrow tone="bronze" className="justify-center">{c.welcome.text1}</Eyebrow>
          <h2 className="display-lg mt-6">
            <span className="text-bronze">{c.welcome.text2}</span> {c.welcome.text3}
          </h2>
          <p className="prose-body mx-auto mt-8 text-muted-foreground">
            {c.welcome.text4}
          </p>
        </Reveal>
      </section>

      {/* 03 Brand Introduction */}
      <section className="container-site pb-14 pt-4 lg:pb-20 lg:pt-6 text-center">
        <Reveal>
          <Eyebrow tone="bronze">{c.promise.text1}</Eyebrow>
          <h2 className="display-lg mt-6">{c.promise.text2}</h2>
        </Reveal>
        <div className="mt-10 grid gap-8 text-left md:mt-16 md:grid-cols-3 md:gap-12">
          {[
            [c.promise.text3, c.promise.text4, Leaf],
            [c.promise.text5, c.promise.text6, Trees],
            [c.promise.text7, c.promise.text8, Droplets],
          ].map(([t, d, Icon], i) => {
            const StepIcon = Icon as typeof Leaf;
            return (
              <Reveal key={String(t)} delay={i * 100} className="pt-4 md:pt-8">
                <div className="flex items-center justify-between text-bronze">
                  <p className="eyebrow">0{i + 1}</p>
                  <StepIcon className="size-4 opacity-80" strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-4 font-display text-2xl">{String(t)}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{String(d)}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 03 Our Products */}
      <section className="container-site section-y">
        <Reveal className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow tone="bronze">{c.products.text1}</Eyebrow>
            <h2 className="display-lg mt-6 max-w-xl">{c.products.text2}</h2>
          </div>
          <TextLink to="/products">{c.products.text3}</TextLink>
        </Reveal>
        <ProductGrid overrides={c.products} />
      </section>

      {/* 04 Our Story */}
      <Split image={(c.story.image || images.ourStory)} alt={c.story.imageDescription}>
        <Eyebrow tone="bronze">{c.story.text1}</Eyebrow>
        <h2 className="display-lg mt-6">{c.story.text2}</h2>
        <p className="prose-body mt-6 text-muted-foreground">{c.story.text3}</p>
        <p className="prose-body mt-6 text-muted-foreground">{c.story.text4}</p>
        <div className="mt-10"><TextLink to="/about">{c.story.text5}</TextLink></div>
      </Split>

      {/* 05 From Nature to Craft */}
      <section className="container-site section-y">
        <Reveal className="max-w-2xl">
          <Eyebrow tone="bronze">{c.craft.text1}</Eyebrow>
          <h2 className="display-lg mt-6">{c.craft.text2}</h2>
        </Reveal>
        <ol className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [c.craft.text3, c.craft.text4, Sprout],
            [c.craft.text5, c.craft.text6, Sparkles],
            [c.craft.text7, c.craft.text8, Flame],
            [c.craft.text9, c.craft.text10, Globe],
          ].map(([t, d, Icon], i) => {
            const CraftIcon = Icon as typeof Sprout;
            return (
              <Reveal key={String(t)} delay={i * 100}>
                <li className="list-none">
                  <span className="flex items-center gap-4">
                    <span className="flex size-9 items-center justify-center border border-bronze text-bronze">
                      <CraftIcon className="size-4" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden />
                  </span>
                  <h3 className="mt-6 text-xl font-medium">{String(t)}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{String(d)}</p>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </section>

      {/* 06 Our Impact */}
      <section className="bg-charcoal text-on-dark">
        <div className="container-site section-y">
          <Reveal><Eyebrow>{c.impact.text1}</Eyebrow><h2 className="display-lg mt-6">{c.impact.text2}</h2></Reveal>
          <div className="mt-16 grid gap-12 md:grid-cols-3">
            {[
              [c.impact.text3, c.impact.text4, Coins],
              [c.impact.text5, c.impact.text6, Trees],
              [c.impact.text7, c.impact.text8, HeartHandshake],
            ].map(([t, d, Icon], i) => {
              const ImpactIcon = Icon as typeof Coins;
              return (
                <Reveal key={String(t)} delay={i * 100} className="pt-8">
                  <ImpactIcon className="mb-4 size-5 text-gold/80" strokeWidth={1.5} aria-hidden />
                  <h3 className="font-display text-3xl text-gold">{String(t)}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-on-dark-muted">{String(d)}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07 Sustainability */}
      <section aria-labelledby="sustainability-title" className="relative isolate flex min-h-[30rem] items-center md:min-h-[36rem] overflow-hidden bg-obsidian text-on-dark">
        <img src={(c.sustainability.image || images.homeSustainability)} alt={c.sustainability.imageDescription} loading="lazy" decoding="async" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
        <div className="overlay-hero absolute inset-0 -z-10" />
        <div className="container-site py-16 lg:py-24">
          <Reveal className="max-w-xl">
            <Eyebrow>{c.sustainability.text1}</Eyebrow>
            <h2 id="sustainability-title" className="display-lg mt-6">{c.sustainability.text2}</h2>
            <ul className="mt-8 space-y-5 text-on-dark-muted">
              {[c.sustainability.text4, c.sustainability.text5, c.sustainability.text6].map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <div className="mt-10"><Button asChild variant="gold" size="xl"><Link to="/sustainability">{c.sustainability.text3}</Link></Button></div>
          </Reveal>
        </div>
      </section>

      {/* 08 Latest Reels */}
      <ReelsSection />

      {/* 09 Gallery Preview */}
      <section className="container-site section-y">
        <Reveal className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><Eyebrow tone="bronze">{c.gallery.text1}</Eyebrow><h2 className="display-lg mt-6">{c.gallery.text2}</h2></div>
          <TextLink to="/gallery">{c.gallery.text3}</TextLink>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2">
          {GALLERY.map((item, i) => ({ ...item, alt: c.gallery[`item${i + 1}Alt`] || item.alt, img: c.gallery[`item${i + 1}Image`] || item.img })).map((g, i) => (
            <Link key={g.alt} to="/gallery" className={`overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <img src={g.img} alt={g.alt} loading="lazy" decoding="async" className="img-zoom aspect-square h-full w-full object-cover" />
            </Link>
          ))}
        </div>
      </section>

      {/* 09 Contact CTA */}
      <section className="bg-obsidian text-on-dark">
        <div className="container-site section-y text-center">
          <Reveal>
            <h2 className="display-lg mx-auto mt-8 max-w-3xl">{c.contact.text1}</h2>
            <p className="prose-body mx-auto mt-6 text-on-dark-muted">{c.contact.text2}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button asChild variant="gold" size="xl"><Link to="/contact">{c.contact.text3}</Link></Button>
              <WhatsAppAction label="Chat on WhatsApp" variant="outline-light" size="xl" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
