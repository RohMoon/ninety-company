import type { MetadataRoute } from "next";

// 정적 export(GitHub Pages)에서 out/robots.txt 로 생성된다
export const dynamic = "force-static";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
