import { Bookmark } from "lucide-react"
import { localePath, type Locale } from "@/lib/i18n/config"
import { siteConfig } from "@/lib/site"
import styles from "./pinterest-save.module.css"

const labels: Record<Locale, string> = {
  en: "Save on Pinterest",
  es: "Guardar en Pinterest",
  fr: "Enregistrer sur Pinterest",
  "zh-cn": "保存到 Pinterest",
}

export function PinterestSave({ locale, path, image, description }: {
  locale: Locale
  path: string
  image: string
  description: string
}) {
  const url = new URL(localePath(path, locale), siteConfig.domain)
  url.searchParams.set("utm_source", "pinterest")
  url.searchParams.set("utm_medium", "organic_social")
  url.searchParams.set("utm_campaign", "website_saves")

  const destination = new URL("https://www.pinterest.com/pin/create/button/")
  destination.search = new URLSearchParams({
    url: url.href,
    media: new URL(image, siteConfig.domain).href,
    description,
  }).toString()

  return <a className={styles.save} href={destination.href} target="_blank" rel="noopener noreferrer">
    <Bookmark size={15} aria-hidden="true" /> {labels[locale]}
  </a>
}
