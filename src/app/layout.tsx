import { SupportChat } from "@/components/SupportChat";
import { BackToTop } from "@/components/BackToTop";
import "@/styles/floating.css";
import { SessionProvider } from "@/components/SessionProvider";
import "@/styles/global.css";
import "@/styles/shell.css";
import "@/styles/commerce.css";
import { Panels } from "@/components/Panels";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoreProvider } from "@/components/Store";
import type { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://127.0.0.1:3000"),
  title: { default: "پوشاک حبیبی", template: "%s | پوشاک حبیبی" },
  description:
    "مجموعه‌های زنانه و مردانه، لباس‌های روزمره و اکسسوری‌های حبیبی را ببینید.",
  robots: { index: false, follow: false },
  openGraph: {
    locale: "fa_IR",
    siteName: "پوشاک حبیبی",
    type: "website",
    images: ["/images/hero.webp"],
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {process.env.NODE_ENV === "production" &&
          ["vazir", "estedad"].map((name) => (
            <link
              key={name}
              rel="preload"
              href={"/fonts/" + name + ".woff2"}
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
          ))}
      </head>
      <body>
        <a href="#main" className="skip">
          رفتن به محتوای اصلی
        </a>
        <StoreProvider>
          <SessionProvider>
            <Header />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
            <Panels />
            <div className="floating-tools">
              <BackToTop />
              <SupportChat />
            </div>
          </SessionProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
