import type { Metadata } from "next";
import { ArrowDown, ChevronDown, Globe, ShieldCheck, Wifi } from "lucide-react";
import { DownloadButton, GuideLink, SetupSteps, TransferPreview } from "./components";
import { canonical, checksumUrl, description, downloadUrl } from "./site";

const title = "Local Share | Local file transfer for Windows and phones";
export const metadata: Metadata = {
  alternates: { canonical: canonical() },
  openGraph: { title, description, url: canonical(), siteName: "Local Share", type: "website", images: [canonical("share-card.png")] },
};

const features = [
  { title: "Stays on your network", detail: "Files move directly between your devices.", icon: Wifi },
  { title: "Works in your phone browser", detail: "Pair from iPhone or Android with a QR code.", icon: Globe },
  { title: "You approve each transfer", detail: "The receiving device accepts the offer first.", icon: ShieldCheck },
];

const questions = [
  { title: "Do I need to install anything on my phone?", answer: "Install Local Share on your Windows PC. Your phone connects through its browser after you scan the QR code or enter the pairing code." },
  { title: "Does Local Share upload files to the cloud?", answer: "Transfers run between your devices over the local network. The app uses local HTTP, so use a trusted private network." },
  { title: "Why can’t my phone reach the PC?", answer: "Keep Local Share open and make sure both devices can reach each other. Guest Wi-Fi, client isolation, and the Windows firewall can block the connection." },
  { title: "Can I send a file from my phone to Windows?", answer: "Yes. Choose the file in your phone browser, send an offer, and accept it on the Windows app. The app’s Settings page shows the folder for received files." },
];

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Local Share",
  url: canonical(),
  operatingSystem: "Windows (x64)",
  applicationCategory: "UtilitiesApplication",
  description,
  downloadUrl,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Home() {
  return <main id="main">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(software).replace(/</g, "\\u003c") }} />
    <section className="wrap hero" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="eyebrow"><span /> Windows PC + phone browser</p>
        <h1 id="hero-title">Send files.<br /> <em>Keep them local.</em></h1>
        <p className="lede">Move photos, videos, and documents between your PC and phone over your local network.</p>
        <div className="hero-actions"><DownloadButton /><a className="hero-guide" href="#setup">How it works <ArrowDown size={17} aria-hidden="true" /></a></div>
        <a className="hero-checksum" href={checksumUrl}>Installer SHA-256 checksum</a>
      </div>
      <TransferPreview />
    </section>
    <section className="wrap benefits" aria-label="Local Share features">
      {features.map(({ title, detail, icon: Icon }) =>
        <article key={title}><span className="feature-icon"><Icon size={22} aria-hidden="true" /></span><div><h2>{title}</h2><p>{detail}</p></div></article>
      )}
    </section>
    <section id="setup" className="setup-section">
      <div className="wrap">
        <div className="section-heading"><div><h2>Connect your phone</h2><p>Start with the desktop app, then pair from your phone.</p></div><GuideLink /></div>
        <SetupSteps />
      </div>
    </section>
    <section id="faq" className="wrap faq">
      <div><h2>Common questions</h2><p>Get connected and start your first transfer.</p><GuideLink /></div>
      <div className="faq-items">{questions.map(({ title, answer }) => <details key={title}>
        <summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p>
      </details>)}</div>
    </section>
  </main>;
}
