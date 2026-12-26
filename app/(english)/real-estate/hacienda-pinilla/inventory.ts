import { casaAtardecer, casaAzurSerena, coralisHomesite, lasBrisasHomesite, villaCalma, villaEncanto } from "./additional-properties"
import { additionalProperties, lapasStartingPriceUsd } from "./catalog-inventory"
import { pinillaText, pinillaImageAlt } from "./pinilla-translations"
import type { Locale } from "@/lib/i18n/config"
import type { FeaturedProperty } from "./featured-properties"
import { propertySlug } from "./paths"

function askingPriceUsd(property: FeaturedProperty) {
  const amount = property.price?.match(/\$([\d,]+(?:\.\d+)?)/)?.[1]
  return amount ? Number(amount.replaceAll(",", "")) : 0
}

const opportunities = ([
  casaAzurSerena,
  {
    name: "Casa Ensueño",
    kind: "residence",
    description: "Completed in 2025 in Los Almendros, this five-bedroom estate pairs expansive glass living spaces with a private pool and covered terrace.",
    price: "$3,125,000",
    highlights: "5 beds · 5 full baths + 2 powder rooms · 5,156 sq ft",
    narrative: [
      "Completed in 2025, Casa Ensueño is a refined estate set on over half an acre within the Los Almendros enclave at Hacienda Pinilla. Offering 5,156 sq ft, the single-level residence includes five spacious en-suite bedrooms, thoughtfully arranged for privacy and comfortable indoor-outdoor living.",
      "Expansive glass openings connect the interiors to a private resort-style pool and covered terrace, an inviting setting for gathering with family and friends throughout the year.",
      "Its location, distinctive architecture and high-end appeal may be attractive to buyers considering rental use as well as personal enjoyment. Any rental projection should be assessed separately; no financial return is represented.",
    ],
    facts: [
      { value: "5,156", label: "SQ FT" }, { value: "5", label: "BEDROOMS" },
      { value: "5 + 2", label: "FULL + POWDER BATHROOMS" }, { value: "Private", label: "SWIMMING POOL" },
      { value: "4", label: "PARKING SPACES" }, { value: "1", label: "FLOOR" },
    ],
    images: [
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-1.jpg?v=1777474943", alt: "Casa Ensueño official property gallery photo 1" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-2.jpg?v=1777474943", alt: "Casa Ensueño official property gallery photo 2" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-3.jpg?v=1777474944", alt: "Casa Ensueño official property gallery photo 3" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-4.jpg?v=1777474944", alt: "Casa Ensueño official property gallery photo 4" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-5.jpg?v=1777474945", alt: "Casa Ensueño official property gallery photo 5" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-6.jpg?v=1777474945", alt: "Casa Ensueño official property gallery photo 6" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-7.jpg?v=1777474946", alt: "Casa Ensueño official property gallery photo 7" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-8.jpg?v=1777474947", alt: "Casa Ensueño official property gallery photo 8" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-9.jpg?v=1777474947", alt: "Casa Ensueño official property gallery photo 9" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-10.jpg?v=1777474948", alt: "Casa Ensueño official property gallery photo 10" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-11.jpg?v=1777474949", alt: "Casa Ensueño official property gallery photo 11" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-12.jpg?v=1777474950", alt: "Casa Ensueño official property gallery photo 12" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-13.jpg?v=1777474951", alt: "Casa Ensueño official property gallery photo 13" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-14.jpg?v=1777474952", alt: "Casa Ensueño official property gallery photo 14" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-15.jpg?v=1777474953", alt: "Casa Ensueño official property gallery photo 15" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-16.jpg?v=1777474953", alt: "Casa Ensueño official property gallery photo 16" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-17.jpg?v=1777474954", alt: "Casa Ensueño official property gallery photo 17" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-18.jpg?v=1777474954", alt: "Casa Ensueño official property gallery photo 18" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-19.jpg?v=1777474955", alt: "Casa Ensueño official property gallery photo 19" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-20.jpg?v=1777474955", alt: "Casa Ensueño official property gallery photo 20" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-21.jpg?v=1777474956", alt: "Casa Ensueño official property gallery photo 21" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-22.jpg?v=1777474957", alt: "Casa Ensueño official property gallery photo 22" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-23.jpg?v=1777474958", alt: "Casa Ensueño official property gallery photo 23" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-24.jpg?v=1777474958", alt: "Casa Ensueño official property gallery photo 24" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-25.jpg?v=1777474958", alt: "Casa Ensueño official property gallery photo 25" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-26.jpg?v=1777474958", alt: "Casa Ensueño official property gallery photo 26" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-27.jpg?v=1777474958", alt: "Casa Ensueño official property gallery photo 27" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/51/51-28.jpg?v=1777474959", alt: "Casa Ensueño official property gallery photo 28" },
    ],
  },
  casaAtardecer,
  villaCalma,
  {
    name: "Villa Senderos",
    kind: "residence",
    description: "A refined four-bedroom tropical villa with private pool, generous terrace and access to a community pool.",
    price: "$999,000",
    highlights: "4 bedrooms · 4 full baths + 1 powder room · 4,553 sq ft",
    narrative: [
      "Villa Senderos offers a refined take on tropical luxury within the exclusive Senderos community at Hacienda Pinilla. This move-in-ready, four-bedroom residence combines sophisticated comfort with effortless indoor-outdoor living.",
      "The home features four full bathrooms, a powder room, private pool, expansive terrace and access to a community pool, framed by lush tropical landscaping. With two floors and parking for two vehicles, the residence is designed for privacy, relaxation and time together.",
      "Whether enjoyed as a personal retreat, vacation residence or prospective investment property, Villa Senderos provides a sophisticated connection to the natural setting of Hacienda Pinilla. Any financial or rental performance should be evaluated separately.",
    ],
    facts: [
      { value: "4,553", label: "SQ FT" }, { value: "4", label: "BEDROOMS" },
      { value: "4 + 1", label: "FULL + POWDER BATHROOMS" }, { value: "Private + shared", label: "POOL ACCESS" },
      { value: "2", label: "PARKING SPACES" }, { value: "2", label: "FLOORS" },
    ],
    images: [
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-1.jpg?v=1792693171", alt: "Villa Senderos official property gallery photo 1" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-2.jpg?v=1792693169", alt: "Villa Senderos official property gallery photo 2" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-3.jpg?v=1792693172", alt: "Villa Senderos official property gallery photo 3" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-4.jpg?v=1792693166", alt: "Villa Senderos official property gallery photo 4" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-5.jpg?v=1793025172", alt: "Villa Senderos official property gallery photo 5" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-6.jpg?v=1792693168", alt: "Villa Senderos official property gallery photo 6" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-7.jpg?v=1792693162", alt: "Villa Senderos official property gallery photo 7" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-8.jpg?v=1792693162", alt: "Villa Senderos official property gallery photo 8" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-9.jpg?v=1792693163", alt: "Villa Senderos official property gallery photo 9" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-10.jpg?v=1792693161", alt: "Villa Senderos official property gallery photo 10" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-11.jpg?v=1792693163", alt: "Villa Senderos official property gallery photo 11" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-12.jpg?v=1792693165", alt: "Villa Senderos official property gallery photo 12" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-13.jpg?v=1793025163", alt: "Villa Senderos official property gallery photo 13" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-14.jpg?v=1792693170", alt: "Villa Senderos official property gallery photo 14" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-15.jpg?v=1793025157", alt: "Villa Senderos official property gallery photo 15" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-16.jpg?v=1792693167", alt: "Villa Senderos official property gallery photo 16" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-17.jpg?v=1792693171", alt: "Villa Senderos official property gallery photo 17" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-18.jpg?v=1792693171", alt: "Villa Senderos official property gallery photo 18" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-19.jpg?v=1792693167", alt: "Villa Senderos official property gallery photo 19" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-20.jpg?v=1792693170", alt: "Villa Senderos official property gallery photo 20" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-21.jpg?v=1792693169", alt: "Villa Senderos official property gallery photo 21" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-22.jpg?v=1792693171", alt: "Villa Senderos official property gallery photo 22" },
      { file: "https://www.haciendapinilla.com/assets/real-estate/64/64-23.jpg?v=1792693170", alt: "Villa Senderos official property gallery photo 23" },
    ],
  },
  villaEncanto,
  coralisHomesite,
  lasBrisasHomesite,
  {
    name: "El Jaguar",
    kind: "homesite",
    description: "An opportunity to acquire a homesite and create a residence tailored to your family.",
    price: "From $399,000",
    startingPrice: true,
    highlights: "42 lot price options · individual areas",
    narrative: [
      "El Jaguar presents a different path to living at Hacienda Pinilla: choosing a residential homesite and developing a residence around your own architectural vision, subject to the applicable community and construction requirements.",
      "The accompanying images illustrate the community context. Contact Marqués for confirmed lot sizes, pricing, current availability and applicable development guidelines.",
    ],
    facts: [ { value: "Homesites", label: "PROPERTY TYPE" }, { value: "Custom", label: "RESIDENCE POTENTIAL" }, { value: "42", label: "PUBLISHED LOT OPTIONS" } ],
    images: [
      { file: "el-jaguar.webp", alt: "Illustration of the El Jaguar homesite community", caption: "Community illustration" },
      { file: "el-jaguar-aerial.webp", alt: "The coastline and grounds of Hacienda Pinilla seen from the El Jaguar virtual tour", caption: "Aerial view from the El Jaguar tour" },
    ],
  },
  {
    name: "Las Lapas",
    kind: "homesite",
    description: "Residential land near the golf setting, offering a canvas for a custom-built home.",
    price: "$" + lapasStartingPriceUsd.toLocaleString("en-US"),
    startingPrice: true,
    highlights: "49 planned homesites",
    narrative: [
      "Las Lapas offers residential homesites for buyers who prefer to create their own residence rather than purchase an existing home. Its setting within Hacienda Pinilla may appeal to those who value both the coastal lifestyle and proximity to golf.",
      "Review the site plan and its enlarged detail, then speak with Marqués about available lots, dimensions, current prices and any construction or access conditions that apply.",
    ],
    facts: [ { value: "Homesites", label: "PROPERTY TYPE" }, { value: "Custom", label: "RESIDENCE POTENTIAL" }, { value: "49", label: "PUBLISHED LOT OPTIONS" } ],
    images: [
      { file: "las-lapas.webp", alt: "Las Lapas site plan showing residential lots within Hacienda Pinilla", caption: "Community site plan" },
      { file: "las-lapas-plan-detail.webp", alt: "Enlarged section of the Las Lapas lot layout beside the golf course", caption: "Site plan detail" },
    ],
  },
  ...additionalProperties,
] satisfies readonly FeaturedProperty[]).sort((first, second) => {
  if (first.kind !== second.kind) return first.kind === "residence" ? -1 : 1
  return askingPriceUsd(second) - askingPriceUsd(first)
})


export const slugs = opportunities.map(item => propertySlug(item.name))
if (new Set(slugs).size !== slugs.length || slugs.includes("")) throw new Error("Invalid Pinilla URLs")

export function inventory(locale: Locale, slug?: string): FeaturedProperty[] {
  const t = (message: string) => pinillaText(message, locale)
  return opportunities.filter(item => slug === undefined || propertySlug(item.name) === slug).map(item => ({
    ...item,
    description: t(item.description),
    price: "price" in item && item.price ? t(item.price) : undefined,
    narrative: item.narrative.map(t),
    highlights: "highlights" in item && item.highlights
      ? t(item.highlights)
      : item.facts.map(({ value, label }) => `${t(value)} ${t(label)}`).join(" · "),
    facts: item.facts.map(fact => ({ value: t(fact.value), label: t(fact.label) })),
    images: item.images.map((image, index) => ({
      ...image,
      alt: image.file.startsWith("https://www.haciendapinilla.com/assets/real-estate/")
        ? pinillaImageAlt(item.name, index, locale) : t(image.alt),
      caption: "caption" in image && typeof image.caption === "string" ? t(image.caption) : undefined,
    })) as unknown as FeaturedProperty["images"],
  }))
}
