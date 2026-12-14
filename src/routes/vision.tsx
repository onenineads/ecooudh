import { usePageContent } from "@/lib/use-page-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Split } from "@/components/site/blocks";
import { PageHero } from "@/components/site/primitives";
import { useLocale } from "@/i18n/locale";
import { visionImages } from "@/lib/images";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/vision")({
  head: () => seo("Vision", "EcoOudh's vision: a global reference for authentic natural agarwood and sustainable indigenous livelihoods."),
  component: Vision,
});

function Vision() {
  const { t } = useLocale();
  const hc = usePageContent("page_vision");
  const v = t.vision;
  return (
    <>
      <PageHero eyebrow={hc.heroLabel} title={hc.heroTitle} image={hc.heroImage || visionImages.hero} crumbs={[{ label: t.nav.vision }]} />
      <Split image={hc.bodyImage || visionImages.body} alt="Forests of Northeast India">
        <p className="display-md">{v.statement}</p>
        {v.body.map((p) => <p key={p} className="prose-body mt-6 text-muted-foreground">{p}</p>)}
        <div className="mt-10 flex flex-wrap gap-4">
          <Button asChild variant="dark" size="xl"><Link to="/products">{v.cta}</Link></Button>
          <Button asChild variant="outline-dark" size="xl"><Link to="/contact">{v.cta2}</Link></Button>
        </div>
      </Split>
    </>
  );
}
