import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { ResidencyFooter } from "@/components/residency-editorial"
import { JsonLd } from "@/components/json-ld"
import { localeDefinitions, localePath, type Locale } from "@/lib/i18n/config"
import { absoluteUrl, breadcrumbSchema, createMetadata } from "@/lib/seo"
import { PropertyDetail } from "./featured-properties"
import { inventory } from "./inventory"
import { basePath, propertyPath } from "./paths"
import styles from "./hacienda-pinilla.module.css"

function listing(slug: string, locale: Locale) {
  const [item] = inventory(locale, slug)
  if (!item) notFound()
  const file = item.images[0].file
  const image = absoluteUrl(file.startsWith("https://") ? file : "/images/real-estate/hacienda-pinilla/" + file)
  const path = propertyPath(item.name)
  const title = item.name + " | Hacienda Pinilla, Costa Rica | Marqués"
  return { item, image, path, title }
}

export function detailMetadata(slug: string, locale: Locale) {
  const { item, path, image, title } = listing(slug, locale)
  const metadata = createMetadata({ title, description: item.description, image, path, absoluteTitle: true })
  const url = absoluteUrl(localePath(path, locale))
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical: url },
    openGraph: { ...metadata.openGraph, url, locale: localeDefinitions[locale].openGraph },
  }
}

const residency = {
  en: "Explore residency by investment in Costa Rica",
  es: "Conozca la residencia por inversión en Costa Rica",
  fr: "Découvrir la résidence par investissement au Costa Rica",
  "zh-cn": "了解哥斯达黎加投资居留",
}

export function PinillaDetail({ slug, locale }: { slug: string; locale: Locale }) {
  const { item, path, image, title } = listing(slug, locale)
  return <div className={styles.shell}>
    <SiteHeader />
    <main className={styles.detailPage}>
      <JsonLd data={[
        breadcrumbSchema([{ name: "Hacienda Pinilla", path: basePath }, { name: item.name, path }]),
        { "@context": "https://schema.org", "@type": "WebPage", name: title,
          url: absoluteUrl(path), inLanguage: localeDefinitions[locale].htmlLang,
          description: item.description, image,
          mainEntity: { "@type": item.kind === "homesite" ? "Place" : "Residence",
            name: item.name, image, description: item.description,
            address: { "@type": "PostalAddress", addressLocality: "Santa Cruz", addressRegion: "Guanacaste", addressCountry: "CR" } } },
      ]} />
      <PropertyDetail key={slug} selected={item} locale={locale} />
      <div className={styles.dialogInner}>
        <a className={styles.exploreResidence} href={localePath("/residency", locale)}>{residency[locale]} ↗</a>
      </div>
    </main>
    <ResidencyFooter />
  </div>
}
