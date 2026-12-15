import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, PageHero, Reveal } from "@/components/site/primitives";
import { ourPeopleImages } from "@/lib/images";
import { seo } from "@/lib/seo";
import { usePageContent } from "@/lib/use-page-content";

export const Route = createFileRoute("/our-people")({
  head: () => seo("Our People", "Meet the Mising, Naga and Reang communities of Northeast India who grow and craft EcoOudh agarwood."),
  component: OurPeople,
});

function OurPeople() {
  const c = usePageContent("page_people");
  const get = (k: string) => (c as Record<string, string>)[k] ?? "";
  const fallback = [ourPeopleImages.person1, ourPeopleImages.person2, ourPeopleImages.person3];
  const people = [1, 2, 3].map((n, i) => ({ title: get(`person${n}Title`), text: get(`person${n}Text`), image: get(`person${n}Image`) || fallback[i] || ourPeopleImages.person1 }));
  const strip = [get("stripImage1") || ourPeopleImages.strip1, get("stripImage2") || ourPeopleImages.strip2, get("stripImage3") || ourPeopleImages.strip3];
  return (
    <>
      <PageHero eyebrow={c.heroLabel} title={c.heroTitle} text={c.heroText} image={c.heroImage || ourPeopleImages.hero} crumbs={[{ label: "Our People" }]} />

      <section className="container-site section-y">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow tone="bronze" className="justify-center">Our People</Eyebrow>
          <h2 className="display-md mt-5">{c.introTitle}</h2>
          <p className="prose-body mx-auto mt-5 text-muted-foreground">{c.introText}</p>
        </Reveal>
        <div className="mt-16 space-y-16 lg:space-y-24">
          {people.map((p, i) => (
            <div key={i} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <img src={p.image} alt={p.title} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-sm object-cover" width={960} height={720} />
              </Reveal>
              <Reveal delay={100}>
                <h3 className="display-md">{p.title}</h3>
                <p className="prose-body mt-5 text-muted-foreground">{p.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-1 sm:grid-cols-3">
        {strip.map((src, i) => <img key={i} src={src} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" width={800} height={600} />)}
      </section>
    </>
  );
}
