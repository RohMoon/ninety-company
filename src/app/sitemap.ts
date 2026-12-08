import type { MetadataRoute } from "next";

// 정적 export(GitHub Pages)에서 out/sitemap.xml 로 생성된다
export const dynamic = "force-static";

const siteUrl = process.env.SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  // 한 페이지 사이트라 루트만 싣는다. 페이지가 늘면 여기에 추가한다
  return [{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
