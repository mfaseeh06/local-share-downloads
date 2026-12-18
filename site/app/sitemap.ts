import type { MetadataRoute } from "next";
import { canonical } from "./site";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: canonical() }, { url: canonical("connect/") }];
}
