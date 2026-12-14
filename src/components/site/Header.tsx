import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/i18n/locale";
import { logoUrl } from "@/lib/images";
import { cn } from "@/lib/utils";
import { usePageContent } from "@/lib/use-page-content";

const NAV = [
  { to: "/", key: "home" },
  { to: "/products", key: "products" },
  { to: "/about", key: "about" },
  { to: "/sustainability", key: "sustainability" },
  { to: "/our-people", key: "people" },
  { to: "/vision", key: "vision" },
  { to: "/contact", key: "contact" },
] as const;

// Pages whose top section is a dark photo/background, so the unscrolled header uses light text.
function startsDark(path: string) {
  return ["/", "/about", "/sustainability", "/vision", "/contact", "/products", "/our-people"].includes(path) || path.startsWith("/products/");
}

export function Header() {
  const { t } = useLocale();
  const details = usePageContent("shared_navigation");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const light = startsDark(pathname) && !scrolled && !open;

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-[padding] duration-500", scrolled && !open ? "px-3 pt-3 sm:px-5" : "px-0 pt-0")}>
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-4 transition-all duration-500",
          scrolled && !open
            ? "h-16 max-w-6xl rounded-full border border-border bg-background/90 px-4 shadow-lg backdrop-blur-md sm:px-6"
            : "container-site h-20 border border-transparent lg:h-24",
          open && "bg-background",
          light ? "text-on-dark" : "text-ink",
        )}
      >
        <Link to="/" aria-label="EcoOudh — Home" className="shrink-0">
          <img src={details.logoImage || logoUrl} alt="EcoOudh" width={250} height={111} className={cn("w-auto transition-all duration-500", scrolled ? "h-9" : "h-10 lg:h-12")} />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  className={cn(
                    "py-2 text-sm transition-colors data-[status=active]:text-gold",
                    light ? "text-on-dark-muted hover:text-on-dark" : "text-muted-foreground hover:text-ink",
                  )}
                >
                  {t.nav[n.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Button asChild variant={light ? "gold" : "dark"} className="hidden h-10 rounded-full px-5 md:inline-flex">
            <Link to="/contact">{t.nav.inquire}</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="size-11 rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.nav.close : t.nav.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-x-0 bottom-0 top-20 bg-background text-ink transition-opacity duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="container-site flex h-full flex-col overflow-y-auto py-8">
          <ul>
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  activeOptions={{ exact: n.to === "/" }}
                  className="block border-b border-border py-4 text-xl text-ink data-[status=active]:text-gold"
                >
                  {t.nav[n.key]}
                </Link>
              </li>
            ))}
          </ul>
          <Button asChild variant="dark" size="xl" className="mt-8 w-full rounded-full">
            <Link to="/contact">{t.nav.inquire}</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
