import { Link } from "@tanstack/react-router";
import { PRODUCT_SLUGS } from "@/i18n/content";
import { useLocale } from "@/i18n/locale";
import { logoUrl } from "@/lib/images";
import { useSiteDetails } from "@/lib/use-site-details";
import { usePageContent } from "@/lib/use-page-content";

export function Footer() {
  const { t } = useLocale();
  const CONTACT = useSiteDetails();
  const details = usePageContent("shared_footer");
  const linkCls = "text-sm text-on-dark-muted transition-colors hover:text-gold";
  return (
    <footer className="bg-ink text-on-dark">
      <div className="container-site grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-4">
          <img src={details.logoImage || logoUrl} alt="EcoOudh" width={250} height={111} loading="lazy" className="h-14 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-on-dark-muted">{t.footer.about}</p>
        </div>
        <div className="lg:col-span-2">
          <h2 className="eyebrow text-gold">{t.footer.products}</h2>
          <ul className="mt-6 space-y-3">
            {PRODUCT_SLUGS.map((s) => (
              <li key={s}>
                <Link to="/products/$slug" params={{ slug: s }} className={linkCls}>
                  {t.products[s].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
          <h2 className="eyebrow text-gold">{t.footer.company}</h2>
          <ul className="mt-6 space-y-3">
            <li><Link to="/about" className={linkCls}>{t.nav.about}</Link></li>
            <li><Link to="/sustainability" className={linkCls}>{t.nav.sustainability}</Link></li>
            <li><Link to="/our-people" className={linkCls}>{t.nav.people}</Link></li>
            <li><Link to="/vision" className={linkCls}>{t.nav.vision}</Link></li>
            <li><Link to="/gallery" className={linkCls}>{details.galleryLink}</Link></li>
            <li><Link to="/contact" className={linkCls}>{t.nav.contact}</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-4">
          <h2 className="eyebrow text-gold">{t.footer.contact}</h2>
          <address className="mt-6 space-y-3 not-italic">
            <a href={`mailto:${CONTACT.email}`} className={`${linkCls} block`} dir="ltr">{CONTACT.email}</a>
            <p className="text-sm leading-relaxed text-on-dark-muted">{CONTACT.addressEn}</p>
          </address>
          <h2 className="eyebrow mt-10 text-gold">{t.footer.follow}</h2>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {CONTACT.social.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line-dark">
        <div className="container-site flex flex-col gap-4 py-8 text-xs text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow mb-2 text-gold sm:mb-0">{details.certification}</p>
          <p>© {new Date().getFullYear()} EcoOudh. {t.footer.rights}</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-gold">{t.footer.privacy}</Link>
            <Link to="/terms" className="hover:text-gold">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
