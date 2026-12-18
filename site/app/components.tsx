import { ArrowDownToLine, ArrowRight, ArrowUpRight, Check, CircleCheck, FileImage, FileText, FolderOpen, Laptop, LockKeyhole, QrCode, Smartphone, Wifi } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { asset, checksumUrl, downloadUrl, releaseUrl } from "./site";

export function Brand() {
  return <Link className="brand" href="/">
    <Image src={asset("logo.png")} width={34} height={34} alt="" />
    <span>Local Share</span>
  </Link>;
}

export function DownloadButton() {
  return <a className="button primary" href={downloadUrl}><ArrowDownToLine size={19} aria-hidden="true" /> Download for Windows x64</a>;
}

export function Header() {
  return <header className="site-header"><div className="wrap header-inner">
    <Brand />
    <nav aria-label="Main navigation">
      <Link href="/connect/">Setup guide</Link>
      <Link href="/#faq">FAQ</Link>
    </nav>
    <a className="header-download" href={downloadUrl}><ArrowDownToLine size={16} aria-hidden="true" /> Download</a>
  </div></header>;
}

export function Footer() {
  return <footer className="wrap footer">
    <Brand />
    <nav aria-label="Downloads and help">
      <Link href="/connect/">Setup guide</Link>
      <a href={checksumUrl}>SHA-256 checksum</a>
      <a href={releaseUrl}>Release notes <ArrowUpRight size={14} aria-hidden="true" /></a>
    </nav>
  </footer>;
}

export function TransferPreview() {
  return <figure className="preview" aria-labelledby="preview-caption">
    <div className="desktop-preview" aria-hidden="true">
      <div className="preview-bar"><span><Image src={asset("logo.png")} width={17} height={17} alt="" /> Local Share</span><i /><i /><i /></div>
      <div className="preview-body">
        <div className="preview-sidebar"><FolderOpen size={16} /><Laptop size={16} /><LockKeyhole size={15} /></div>
        <div className="preview-content">
          <div className="preview-status"><Wifi size={12} /> Local network</div>
          <b>Share files</b>
          <div className="preview-file"><FileImage size={18} /><span>Weekend photos.zip<small>18.4 MB</small></span><CircleCheck size={15} /></div>
          <div className="preview-file muted-file"><FileText size={18} /><span>Notes.pdf<small>240 KB</small></span></div>
        </div>
      </div>
    </div>
    <div className="phone-preview" aria-hidden="true">
      <div className="phone-camera" />
      <div className="phone-brand"><Image src={asset("logo.png")} width={19} height={19} alt="" /> Local Share</div>
      <div className="phone-success"><Check size={27} strokeWidth={2.6} /></div>
      <b>File received</b>
      <span>Weekend photos.zip</span>
      <div className="phone-action">Save file</div>
    </div>
    <figcaption id="preview-caption">Example transfer between Windows and a phone browser</figcaption>
  </figure>;
}

const steps = [
  { title: "Install on Windows", body: "Download and run the Windows x64 installer. Open Local Share and connect both devices to the same trusted network.", icon: Laptop },
  { title: "Scan the desktop QR code", body: "Use your phone’s camera to open the QR link. You can also open the address shown on your PC and enter the pairing code.", icon: QrCode },
  { title: "Send and accept", body: "Choose your files on either device and send an offer. Accept it on the receiving device to start the transfer.", icon: Smartphone },
];

export function SetupSteps() {
  return <ol className="steps" role="list">{steps.map(({ title, body, icon: Icon }, index) =>
    <li key={title}>
      <div className="step-top"><Icon size={23} aria-hidden="true" /><span>Step {index + 1}</span></div>
      <h3>{title}</h3><p>{body}</p>
    </li>
  )}</ol>;
}

export function GuideLink() {
  return <Link className="text-link" href="/connect/">Read the setup guide <ArrowRight size={17} aria-hidden="true" /></Link>;
}
