import { createFileRoute } from "@tanstack/react-router";
import { Legal } from "@/components/site/Legal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => seo("Terms & Conditions", "Terms for using the EcoOudh website."),
  component: () => <Legal kind="terms" />,
});
