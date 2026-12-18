import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { DownloadButton, SetupSteps } from "../components";
import { canonical } from "../site";

const description = "Connect your iPhone or Android phone to Local Share on Windows using a QR code or manual pairing. Find help with Wi-Fi, pairing codes, and receiving files.";
export const metadata: Metadata = {
  title: "Connect a phone to Windows",
  description,
  alternates: { canonical: canonical("connect/") },
  openGraph: { title: "Connect a phone to Windows | Local Share", description, url: canonical("connect/"), siteName: "Local Share", images: [canonical("share-card.png")] },
};

export default function Connect() {
  return <main id="main">
    <section className="wrap guide">
      <Link href="/" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> Home</Link>
      <h1>Connect your phone to Local Share</h1>
      <p className="lede">Use your iPhone or Android browser to send and receive files with your Windows PC over a trusted local network.</p>
      <DownloadButton />
      <div className="guide-steps"><h2>Get started</h2><SetupSteps /></div>
      <div className="guide-notes">
        <article><h2>Pair manually</h2><p>In the Windows app, open <strong>Connect a phone</strong>. On your phone, type the displayed connection address into your browser, including the port if shown. Enter the pairing code on the page and select <strong>Connect</strong>. If the code has expired, select <strong>Refresh pairing code</strong> on your PC and enter the new code.</p></article>
        <article><h2>If the address won’t open</h2><p>Keep the Windows app open and confirm both devices are on the same trusted network. A wired PC can also work if the phone’s Wi-Fi can reach it. Guest Wi-Fi may isolate devices. If Windows Firewall blocks the app, review access for Local Share on the private network.</p></article>
        <article><h2>Find your received files</h2><p>On Windows, open <strong>Settings</strong> in Local Share to see the receive folder. On your phone, use the browser’s save or download control and check its downloads location. Keep the phone browser in the foreground while a transfer is running.</p></article>
      </div>
    </section>
  </main>;
}
