"use client";

import { useApp } from "@/context/AppContext";
import { PHONES } from "@/data/translations";
import { PhoneNumber } from "@/components/PhoneNumber";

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
    <footer className="border-t border-white/10 bg-[#0B2D5B] text-[#C0C6CC]">
      <div className="section-pad py-14 md:py-16">
        <div className="container-max grid gap-10 md:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center border border-[#C0C6CC]/35 bg-white/5 text-[0.7rem] font-black tracking-[0.12em] text-white">
                RA
              </span>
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
              <li className="text-[#C0C6CC]">{t.contact.locationValue}</li>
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
