import type { Metadata } from "next";
import { LanguageProvider } from "./component/LanguageProvider";
import SiteFooter from "./component/SiteFooter";
import SiteHeader from "./component/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "KlikBaca - Katalog Buku",
  description:
    "Katalog buku untuk mencari berdasarkan judul, penulis, atau topik, dengan data terbuka dari Open Library.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <LanguageProvider>
          <div className="site-shell">
            <SiteHeader />
            {children}
            <SiteFooter />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
