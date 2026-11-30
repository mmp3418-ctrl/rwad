"use client";

import { useState } from "react";

/**
 * Single brand logo — Navbar only.
 * LOGO FILE: public/logo.png  →  /logo.png
 */
export function Logo({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={`logo-plate ${className}`.trim()}>
      {/* LOGO FILE: public/logo.png */}
      {!failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo.png"
          alt="شركة رواد عالم السيارات"
          className="logo-img"
          width={96}
          height={96}
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="relative z-[1] select-none text-[0.62em] font-black tracking-[0.14em] text-white">
          RA
        </span>
      )}
    </span>
  );
}
