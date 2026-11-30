"use client";

import { useApp } from "@/context/AppContext";
import { PHONES } from "@/data/translations";
import { PhoneNumber } from "@/components/PhoneNumber";

export function Footer() {
  const { t, locale } = useApp();
  const year = new Date().getFullYear();

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#sectors", label: t.nav.sectors },
    { href: "#services", label: t.nav.services },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="on-dark relative overflow-hidden border-t border-white/10 bg-[#0B2D5B]">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_0%,rgba(192,198,204,0.12),transparent_45%),radial-gradient(ellipse_at_90%_100%,rgba(139,0,0,0.18),transparent_40%)]"
        aria-hidden
      />
      <div className="blueprint-grid absolute inset-0 opacity-20" aria-hidden />

      <div className="section-pad relative py-14 md:py-16">
        <div className="container-max grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <p className="text-on-dark mb-3 text-sm font-bold tracking-wide">
              {locale === "ar" ? "رواد عالم السيارات" : "Rowad Alam Al-Sayarat"}
            </p>
            <p className="text-on-dark-muted max-w-md text-sm leading-relaxed">
              {t.footer.legalName}
            </p>
          </div>

          <div>
            <h3 className="text-on-dark mb-4 text-xs font-bold tracking-[0.16em] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-on-dark-muted text-sm transition-colors hover:!text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-on-dark mb-4 text-xs font-bold tracking-[0.16em] uppercase">
              {t.footer.contactInfo}
            </h3>
            <ul className="text-on-dark-muted space-y-2.5 text-sm">
              {PHONES.map((phone) => (
                <li key={phone.tel}>
                  <a href={`tel:${phone.tel}`} className="hover:!text-white">
                    <PhoneNumber value={phone.display} />
                  </a>
                </li>
              ))}
              <li>{t.contact.locationValue}</li>
            </ul>
          </div>
        </div>

        <div className="container-max mt-12 border-t border-white/10 pt-6">
          <p className="text-on-dark-muted text-xs opacity-90">
            © {year} {t.footer.legalName}. {t.footer.rights}.
          </p>
        </div>
      </div>
    </footer>
  );
}
