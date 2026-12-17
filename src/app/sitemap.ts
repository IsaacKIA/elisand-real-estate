import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/elisand";
import { PUBLICATIONS } from "@/data/publications";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://elisandgroup.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/diaspora`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/publications`, lastModified: now, changeFrequency: "weekly", priority: 0.88 },
    { url: `${BASE_URL}/how-we-work`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${BASE_URL}/projects`, lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: `${BASE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.82 },
    { url: `${BASE_URL}/careers`, lastModified: now, changeFrequency: "weekly", priority: 0.82 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.88,
  }));

  const publicationRoutes: MetadataRoute.Sitemap = PUBLICATIONS.map((pub) => ({
    url: `${BASE_URL}/publications/${pub.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.84,
  }));

  return [...coreRoutes, ...serviceRoutes, ...publicationRoutes];
}
