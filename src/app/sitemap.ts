import type { MetadataRoute } from "next"
import { siteConfig } from "./siteConfig"

const routes = [
  "",
  "/pricing",
  "/analytics",
  "/procy",
  "/recommendations",
  "/agents",
  "/changelog",
  "/contact",
  "/privacy",
  "/terms",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({ url: `${siteConfig.url}${route}` }))
}
