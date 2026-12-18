import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Footer, Header } from "./components";
import { asset, canonical, description, siteUrl } from "./site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Local Share | Local file transfer for Windows and phones", template: "%s | Local Share" },
  description,
  applicationName: "Local Share",
  icons: { icon: asset("logo.png"), apple: asset("logo.png") },
  openGraph: { type: "website", siteName: "Local Share", locale: "en_US", images: [{ url: canonical("share-card.png"), width: 1200, height: 630, alt: "Local Share, local file transfer for Windows and phones" }] },
  twitter: { card: "summary_large_image", images: [canonical("share-card.png")] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    {children}
    <Footer />
  </body></html>;
}
