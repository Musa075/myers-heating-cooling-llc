import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://myersheatingcoolingpa.com";

  const staticPages = [
    "",
    "/about",
    "/reviews",
    "/financing",
    "/faq",
    "/contact",
  ];

  const services = [
    "/services/ac-repair",
    "/services/ac-installation",
    "/services/heating-repair",
    "/services/furnace-installation",
    "/services/maintenance",
    "/services/indoor-air-quality",
    "/services/emergency-service",
    "/services/commercial-hvac",
  ];

  const serviceAreas = [
    "/service-areas/rebersburg",
    "/service-areas/millheim",
    "/service-areas/madisonburg",
    "/service-areas/aaronsburg",
    "/service-areas/bellefonte",
    "/service-areas/state-college",
    "/service-areas/spring-mills",
    "/service-areas/centre-hall",
  ];

  const allPaths = [...staticPages, ...services, ...serviceAreas];

  return allPaths.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1.0 : path.startsWith("/services/") ? 0.8 : 0.6,
  }));
}
