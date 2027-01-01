import type { MetadataRoute } from "next";
import { WORKS } from "./_components/Works/works-data";
import { SITE_URL } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const Pages = ["", "/our-works", "/about-us", "/why-us", "/contacts"];
  const Works = WORKS.map(({ slug }) => `/our-works/${slug}`);
  return [...Pages, ...Works].map((x) => ({ url: SITE_URL + x }));
}
