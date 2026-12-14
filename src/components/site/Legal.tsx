import { Breadcrumbs } from "./primitives";
import { useLocale } from "@/i18n/locale";

export function Legal({ kind }: { kind: "privacy" | "terms" }) {
  const { t } = useLocale();
  const title = kind === "privacy" ? t.legal.privacyTitle : t.legal.termsTitle;
  return (
    <>
      <section className="bg-obsidian pb-16 pt-36 text-on-dark">
        <div className="container-site">
          <Breadcrumbs light items={[{ label: title }]} />
          <h1 className="display-lg">{title}</h1>
          <p className="mt-4 text-sm text-on-dark-muted">{t.legal.updated}</p>
        </div>
      </section>
      <section className="container-site section-y max-w-3xl">
        {t.legal[kind].map((s) => (
          <div key={s.h} className="mb-10">
            <h2 className="text-xl font-medium">{s.h}</h2>
            <p className="prose-body mt-3 text-muted-foreground">{s.p}</p>
          </div>
        ))}
      </section>
    </>
  );
}
