import type { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://ahmadimran.vercel.app";
  const routes = [
    "",
    "/projects/sentry-loop",
    "/projects/triax",
    "/projects/cognilead",
    "/projects/lumen",
    "/projects/autopulse",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
