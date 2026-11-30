import type { MetadataRoute } from "next";
import { caseHref, cases } from "@/content/cas";
import { editions } from "@/content/editions";
import { articleHref, articles } from "@/content/journal";
import { serviceDetails } from "@/content/services";
import { site } from "@/content/site";
import { cities } from "@/content/villes";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/editions",
    "/brief",
    "/cas",
    "/methode",
    "/journal",
    "/affiliation",
    "/faq",
    "/a-propos",
    ...editions.map((e) => `/editions/${e.slug}`),
    ...cities.map((c) => `/${c.slug}`),
    ...serviceDetails.map((s) => `/${s.city}/${s.slug}`),
    ...cases.map(caseHref),
    ...articles.map(articleHref),
  ];
  return paths.filter((path) => path !== undefined).map((path) => ({ url: new URL(path, site.url).toString() }));
}
