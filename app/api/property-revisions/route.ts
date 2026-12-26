import { createHash } from "node:crypto"
import { inventory } from "@/app/(english)/real-estate/hacienda-pinilla/inventory"
import { basePath, propertyPath } from "@/app/(english)/real-estate/hacienda-pinilla/paths"
import { jaguarHomesites, lapasHomesites } from "@/app/(english)/real-estate/hacienda-pinilla/homesite-inventory"
import { locales, localePath } from "@/lib/i18n/config"
import { getPublicRealEstateOpportunities } from "@/lib/opportunities/repository"
import { hasCompletePropertyTranslation } from "@/lib/international-seo"
import { isNonProductionDeployment } from "@/lib/crawl-policy"

export const dynamic = "force-static"
const digest = (value: unknown) => createHash("sha256").update(JSON.stringify(value)).digest("hex")

export async function GET() {
  if (isNonProductionDeployment()) return new Response(null, { status: 404 })
  const pages: Record<string,string> = {}
  const publicProperties = await getPublicRealEstateOpportunities()
  for (const locale of locales) {
    const cards = inventory(locale)
    for (const card of cards) {
      const lots = card.name === "El Jaguar" ? jaguarHomesites : card.name === "Las Lapas" ? lapasHomesites : null
      pages[localePath(propertyPath(card.name), locale)] = digest([card, lots])
    }
    pages[localePath(basePath, locale)] = digest(cards.map(c => [c.name,c.description,c.price,c.highlights,c.images]))
    for (const property of publicProperties) {
      if (locale !== "en" && !hasCompletePropertyTranslation(property)) continue
      pages[localePath("/real-estate/" + encodeURIComponent(property.slug), locale)] = digest(property)
    }
  }
  return Response.json(pages, { headers: { "X-Robots-Tag": "noindex" } })
}
