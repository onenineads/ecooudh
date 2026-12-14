import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy Policy", "How EcoOudh handles information shared through this website."),
  component: () => <Legal kind="privacy" />,
});
