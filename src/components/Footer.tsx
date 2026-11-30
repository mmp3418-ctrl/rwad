"use client";

import { useApp } from "@/context/AppContext";
import { PHONES } from "@/data/translations";
import { PhoneNumber } from "@/components/PhoneNumber";
import { Logo } from "@/components/Logo";

export function Footer() {
  const { t } = useApp();
  const year = new Date().getFullYear();

  const links = [
    { href: "#home", label: t.nav.home },
    { href: "#services", label: t.nav.services },
    { href: "#sectors", label: t.nav.sectors },
    { href: "#about", label: t.nav.about },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B2D5B] text-[#C0C6CC]">
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(192,198,204,0.12),transparent_45%),radial-gradient(ellipse_at_90%_100%,rgba(139,0,0,0.2),transparent_40%)]"
        aria-hidden
      />
      <div className="blueprint-grid absolute inset-0 opacity-20" aria-hidden />

      <div className="section-pad relative py-14 md:py-16">
        <div className="container-max grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              {/* LOGO FILE: public/logo.png — Footer emblem */}
              <Logo size="footer" />
              <span className="text-sm font-bold tracking-wide text-white">
                Rowad Alam Al-Sayarat
              </span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#C0C6CC]">
              {t.footer.legalName}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold tracking-[0.18em] text-white uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#C0C6CC] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-bold tracking-[0.18em] text-white uppercase">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C0C6CC]">
              {PHONES.map((phone) => (
                <li key={phone.tel}>
                  <a
                    href={`tel:${phone.tel}`}
                    className="transition-colors hover:text-white"
                  >
                    <PhoneNumber value={phone.display} />
                  </a>
                </li>
              ))}
              <li>{t.contact.locationValue}</li>
            </ul>
          </div>
        </div>

        <div className="container-max mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-[#C0C6CC]/90">
            © {year} {t.footer.legalName}. {t.footer.rights}.
          </p>
        </div>
      </div>
    </footer>
  );
}
