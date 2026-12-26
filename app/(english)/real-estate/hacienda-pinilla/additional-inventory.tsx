import { ArrowUpRight } from "lucide-react"
import type { Locale } from "@/lib/i18n/config"
import { siteConfig } from "@/lib/site"
import { additionalInventory } from "./catalog-inventory"
import { pinillaText } from "./pinilla-translations"
import styles from "./hacienda-pinilla.module.css"

export function AdditionalInventory({ locale }: { locale: Locale }) {
  const t = (message: string) => pinillaText(message, locale)
  const numbers = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 })
  const prices = new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 })

  return (
    <section className={styles.additionalInventory} aria-labelledby="additional-pinilla-inventory">
      <h3 id="additional-pinilla-inventory">{t("More properties at Hacienda Pinilla")}</h3>
      <p className={styles.sectionNote}>{t("Published asking prices in USD. Ask Marqués to confirm current pricing, details and availability.")}</p>
      <ul className={styles.inventoryGrid}>
        {additionalInventory.map(({ name, priceUsd, areaSqFt }) => {
          const enquiry = `${t("Hello Marqués, I would like more information and a private consultation about")} ${name} ${t("at Hacienda Pinilla.")}`
          return (
            <li className={styles.inventoryCard} key={name}>
              <p className={styles.propertyType}>{t("Private residence")}</p>
              <h4>{name}</h4>
              <p className={styles.inventoryPrice}>{prices.format(priceUsd)}</p>
              <p className={styles.inventoryArea}>{numbers.format(areaSqFt)} {t("SQ FT")}</p>
              <a className={styles.propertyLink} href={siteConfig.whatsapp + "?text=" + encodeURIComponent(enquiry)} target="_blank" rel="noopener noreferrer" aria-label={`${t("Enquire about")} ${name}`}>
                {t("Enquire")} <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
