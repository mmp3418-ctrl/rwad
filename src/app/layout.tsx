import type { Metadata } from "next";
import {
  IBM_Plex_Sans_Arabic,
  Plus_Jakarta_Sans,
  Tajawal,
} from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "شركة رواد عالم السيارات | استيراد وسائل النقل وكمالياتها",
  description:
    "شركة رواد عالم السيارات لإستيراد وسائل النقل وكمالياتها بمختلف أنواعها — ريادة في استيراد السيارات، المعدات الثقيلة، والمركبات البحرية في ليبيا.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${tajawal.variable} ${plusJakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme')||localStorage.getItem('rowad-theme');if(t!=='light'&&t!=='dark'){t='light';}if(t==='dark'){d.classList.add('dark');}else{d.classList.remove('dark');}d.style.colorScheme=t;d.dataset.theme=t;var l=localStorage.getItem('locale')||localStorage.getItem('rowad-locale');if(l==='en'){d.lang='en';d.dir='ltr';}else{d.lang='ar';d.dir='rtl';}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className="bg-[#F8FAFC] text-[#1E293B] antialiased dark:bg-[#061121] dark:text-[#E2E8F0]"
        data-locale="ar"
        data-theme="light"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
