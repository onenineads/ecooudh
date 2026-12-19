import { usePageContent } from "@/lib/use-page-content";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useRef, type FormEvent } from "react";
import { Mail, MapPin, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow, PageHero } from "@/components/site/primitives";
import { useSiteDetails } from "@/lib/use-site-details";
import { useLocale } from "@/i18n/locale";
import { contactImages } from "@/lib/images";
import { seo } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { contactSchema } from "@/lib/contact-schema";
import { getWhatsAppLink } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  validateSearch: (s: Record<string, unknown>): { type?: "wholesale" } =>
    s["type"] === "wholesale" ? { type: "wholesale" } : {},
  head: () => seo("Contact", "Contact EcoOudh for product inquiries, partnerships, wholesale and distribution opportunities."),
  component: Contact,
});

const fieldCls = "mt-2 w-full border-0 border-b border-input bg-transparent py-3 text-base outline-none transition-colors focus:border-bronze";

function Contact() {
  const { t } = useLocale();
  const hc = usePageContent("page_contact");
  const c = t.contact;
  const CONTACT = useSiteDetails();
  const { type } = Route.useSearch();
  const navigate = useNavigate({ from: "/contact" });
  const wholesale = type === "wholesale";
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  function parseForm(form: HTMLFormElement) {
    const f = Object.fromEntries(new FormData(form)) as {
      name?: string; email?: string; message?: string; company?: string; country?: string; volume?: string; type?: string;
    };
    const parsed = contactSchema.safeParse({ ...f, inquiry_type: wholesale ? "Wholesale & distribution" : f.type });
    setErrors({});
    if (!parsed.success) {
      setErrors(Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), issue.message])));
      return null;
    }
    const d = parsed.data;
    const lines = [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      `Type: ${d.inquiry_type}`,
      d.company ? `Company: ${d.company}` : "",
      d.country ? `Country: ${d.country}` : "",
      d.volume ? `Volume: ${d.volume}` : "",
      "",
      d.message,
    ].filter((line, i, arr) => line !== "" || (i > 0 && arr[i - 1] !== ""));
    return { data: d, body: lines.join("\n") };
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = parseForm(e.currentTarget);
    if (!result) return;
    const subject = `EcoOudh Inquiry: ${result.data.inquiry_type}`;
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(result.body)}`;
    setDone(true);
  }

  function submitWhatsApp() {
    if (!formRef.current) return;
    const result = parseForm(formRef.current);
    if (!result) return;
    const url = getWhatsAppLink(CONTACT.whatsapp, result.body);
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
    setDone(true);
  }

  const field = (name: string, label: string, opts: { type?: string; area?: boolean } = {}) => (
    <div>
      <label htmlFor={name} className="eyebrow text-muted-foreground">{label}</label>
      {opts.area ? (
        <textarea id={name} name={name} rows={5} maxLength={6000} className={fieldCls} aria-invalid={!!errors[name]} aria-describedby={`${name}-err`} />
      ) : (
        <input id={name} name={name} type={opts.type ?? "text"} maxLength={name === "email" ? 255 : name === "volume" ? 500 : name === "company" ? 200 : 100} className={fieldCls} aria-invalid={!!errors[name]} aria-describedby={`${name}-err`} />
      )}
      {errors[name] && <p id={`${name}-err`} className="mt-2 text-sm text-destructive">{errors[name]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow={hc.heroLabel} title={hc.heroTitle} text={hc.heroText} image={hc.heroImage || contactImages.hero} crumbs={[{ label: t.nav.contact }]} />
      <section className="container-site section-y grid gap-16 lg:grid-cols-12">
        <aside className="space-y-10 lg:col-span-4">
          <div>
            <Eyebrow tone="bronze" className="items-center gap-2">
              <Mail className="size-3.5" strokeWidth={1.5} aria-hidden />
              <span>{c.emailLabel}</span>
            </Eyebrow>
            <a href={`mailto:${CONTACT.email}`} dir="ltr" className="mt-4 block text-lg hover:text-bronze">{CONTACT.email}</a>
          </div>
          <div>
            <Eyebrow tone="bronze" className="items-center gap-2">
              <MapPin className="size-3.5" strokeWidth={1.5} aria-hidden />
              <span>{c.addressLabel}</span>
            </Eyebrow>
            <p className="mt-4 leading-relaxed text-muted-foreground">{CONTACT.addressEn}</p>
          </div>
          <div>
            <Eyebrow tone="bronze" className="items-center gap-2">
              <Share2 className="size-3.5" strokeWidth={1.5} aria-hidden />
              <span>{c.followLabel}</span>
            </Eyebrow>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
              {CONTACT.social.map((s) => <li key={s.name}><a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm hover:text-bronze">{s.name}</a></li>)}
            </ul>
          </div>
        </aside>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 className="display-md">{c.formTitle}</h2>
          <div role="tablist" className="mt-8 flex gap-6 border-b">
            {[false, true].map((w) => (
              <Button variant="ghost" key={String(w)} role="tab" type="button" aria-selected={wholesale === w}
                onClick={() => { setDone(false); setErrors({}); navigate({ search: w ? { type: "wholesale" } : {}, replace: true }); }}
                className={cn("eyebrow -mb-px border-b pb-4 transition-colors", wholesale === w ? "border-obsidian text-foreground" : "border-transparent text-muted-foreground hover:text-foreground")}>
                {w ? c.tabWholesale : c.tabGeneral}
              </Button>
            ))}
          </div>
          {done ? (
            <div className="mt-10 border p-8" role="status">
              <h3 className="text-xl font-medium">{c.successTitle}</h3>
              <p className="mt-3 text-muted-foreground">{c.successText}</p>
              <Button variant="outline-dark" size="xl" className="mt-6" onClick={() => setDone(false)}>{c.again}</Button>
            </div>
          ) : (
            <form ref={formRef} key={String(wholesale)} noValidate onSubmit={submit} className="mt-10 grid gap-8 sm:grid-cols-2">
              {field("name", c.name)}
              {field("email", c.email, { type: "email" })}
              {wholesale ? (
                <>
                  {field("company", c.company)}
                  {field("country", c.country)}
                  <div className="sm:col-span-2">{field("volume", c.volume)}</div>
                </>
              ) : (
                <div className="sm:col-span-2">
                  <label htmlFor="type" className="eyebrow text-muted-foreground">{c.type}</label>
                  <select id="type" name="type" className={fieldCls}>
                    {c.types.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </div>
              )}
              <div className="sm:col-span-2">{field("message", c.message, { area: true })}</div>
              <div className="sm:col-span-2">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button type="submit" variant="dark" size="xl" className="w-full sm:w-auto">{c.submit}</Button>
                  {CONTACT.whatsapp && (
                    <Button type="button" variant="outline-dark" size="xl" className="w-full sm:w-auto" onClick={submitWhatsApp}>
                      <MessageCircle className="size-4" aria-hidden="true" />
                      Send via WhatsApp
                    </Button>
                  )}
                </div>
                {errors['submit'] && <p role="alert" className="mt-4 text-sm text-destructive">{errors['submit']}</p>}
                <p className="mt-4 text-xs text-muted-foreground">{c.note}</p>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
