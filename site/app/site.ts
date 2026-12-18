const github = "https://github.com/mfaseeh06/local-share-downloads/releases/latest";
const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  (productionDomain ? `https://${productionDomain}` : "https://mfaseeh06.github.io/local-share-downloads/");

export const siteUrl = configuredUrl.endsWith("/") ? configuredUrl : `${configuredUrl}/`;
export const downloadUrl = `${github}/download/Local-Share-Windows-x64-setup.exe`;
export const checksumUrl = `${downloadUrl}.sha256`;
export const releaseUrl = github;
export const description = "Transfer files between a Windows PC and an iPhone or Android browser over your local Wi-Fi. Download Local Share for Windows x64 and connect by QR code.";

export function asset(file: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/${file}`;
}

export function canonical(route = "") {
  return new URL(route, siteUrl).href;
}
