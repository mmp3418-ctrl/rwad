"use client";

import { useState } from "react";

type LogoSize = "nav" | "hero" | "feature" | "footer";

const SIZE_CLASS: Record<LogoSize, string> = {
  nav: "logo-plate--nav",
  hero: "logo-plate--hero",
  feature: "logo-plate--feature",
  footer: "logo-plate--footer",
};

/**
 * Brand logo with dedicated highlight backdrop plate.
 * LOGO FILE: public/logo.png  →  served as /logo.png
 * Drop your PNG into `public/logo.png` — layout never breaks if missing.
 */
export function Logo({
  size = "nav",
  className = "",
}: {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <span
      className={`logo-plate ${SIZE_CLASS[size]} ${className}`.trim()}
      aria-hidden={failed ? undefined : true}
    >
      {/* LOGO FILE: public/logo.png */}
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo.png"
          alt="شركة رواد عالم السيارات"
          className="logo-img"
          width={128}
          height={128}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="relative z-[1] select-none text-[0.62em] font-black tracking-[0.14em] text-white drop-shadow">
          RA
        </span>
      )}
    </span>
  );
}
