import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXTAUTH_URL ?? "http://localhost:3000").replace(
    /\/$/,
    ""
  );
  const staticPages: MetadataRoute.Sitemap = [
    "",
    "/packages",
    "/reviews",
    "/booking",
    "/tips",
    "/about",
    "/contact",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  let tips: MetadataRoute.Sitemap = [];
  try {
    const rows = await prisma.tip.findMany({
      where: { isPublished: true },
      select: { slug: true, updatedAt: true },
    });
    tips = rows.map((t) => ({
      url: `${base}/tips/${t.slug}`,
      lastModified: t.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));
  } catch {
    /* DB unavailable during build */
  }

  return [...staticPages, ...tips];
}
