import { insightsCopy, insightsPath, secondBasePath, insightsPinterestImage } from "@/lib/insights-copy"
import { siteConfig } from "@/lib/site"

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;")
}

export function GET() {
  const article = insightsCopy.en
  const canonical = new URL(secondBasePath, siteConfig.domain)
  const destination = new URL(canonical)
  destination.search = new URLSearchParams({
    utm_source: "pinterest",
    utm_medium: "organic_social",
    utm_campaign: "insights_rss",
    utm_content: "second_base",
  }).toString()
  const image = new URL(insightsPinterestImage, siteConfig.domain)
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>${xml(siteConfig.name)} | Insights</title>
    <link>${xml(new URL(insightsPath, siteConfig.domain).href)}</link>
    <description>${xml(article.indexIntro)}</description>
    <language>en</language>
    <item>
      <title>${xml(article.title)}</title>
      <link>${xml(destination.href)}</link>
      <guid isPermaLink="true">${xml(canonical.href)}</guid>
      <description>${xml(article.intro)}</description>
      <media:content url="${xml(image.href)}" type="image/jpeg" medium="image" width="1000" height="1500" />
    </item>
  </channel>
</rss>`
  return new Response(body, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  })
}
