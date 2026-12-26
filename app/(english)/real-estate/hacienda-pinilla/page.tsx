import { WhatsAppLink } from "@/components/whatsapp-link"
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react"
import { EnquiryButton } from "@/components/enquiry-provider"
import { LocaleLink as Link } from "@/components/locale-link"
import { ResidencyFooter } from "@/components/residency-editorial"
import { SiteHeader } from "@/components/site-header"
import { FeaturedPropertyCards } from "./featured-properties"
import { inventory } from "./inventory"
import { propertyPath } from "./paths"
import { pinillaText } from "./pinilla-translations"
import type { Locale } from "@/lib/i18n/config"
import { localizedMetadata } from "@/lib/international-seo"
import { JsonLd } from "@/components/json-ld"
import { absoluteUrl, breadcrumbSchema, webPageSchema } from "@/lib/seo"
import styles from "./hacienda-pinilla.module.css"

const pinillaPath = "/real-estate/hacienda-pinilla"
export const metadata = localizedMetadata(pinillaPath, "en")

const photos = {
  hero: "https://www.haciendapinilla.com/assets/img/amenities/beach-club/beach-club-1.jpg",
  golf: "https://www.haciendapinilla.com/assets/img/amenities/golf/golf-1.jpg",
  beach: "https://www.haciendapinilla.com/assets/img/amenities/beach-club/main.jpg",
  map: "https://www.haciendapinilla.com/assets/img/maps/hp-map.png",
} as const

const estateHighlights = [
  { number: "4,500+", label: "Gated acres" },
  { number: "18", label: "Golf holes" },
  { number: "72", label: "Course par" },
  { number: "Pacific", label: "Coastal setting" },
] as const

export default function HaciendaPinillaPage({ locale = "en" }: { locale?: Locale }) {
  const t = (message: string) => pinillaText(message, locale)
  const localizedOpportunities = inventory(locale)
  return <div className={styles.shell}>
    <SiteHeader />
    <JsonLd data={[
      webPageSchema({
        title: "Hacienda Pinilla | Marqués Luxury Real Estate",
        description: "Discover private residences, residential homesites, golf and coastal living at Hacienda Pinilla through Marqués.",
        path: pinillaPath,
        image: "/images/real-estate/hacienda-pinilla/casa-ensueno.webp",
      }, "CollectionPage"),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Luxury Real Estate", path: "/real-estate" },
        { name: "Hacienda Pinilla", path: pinillaPath },
      ]),
      {
        "@context": "https://schema.org", "@type": "ItemList",
        name: t("Private residences") + " " + t("and homesites"),
        itemListElement: localizedOpportunities.map(({ name, description }, position) => ({
          "@type": "ListItem", position: position + 1,
          item: { "@type": "WebPage", name, description, url: absoluteUrl(propertyPath(name)) },
        })),
      },
    ]} />
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="hacienda-title">
        <img className={styles.heroImage} src={photos.hero} alt={t("Hacienda Pinilla Beach Club overlooking the Pacific coast")} fetchPriority="high" />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          <p className={styles.kicker}>{t("MARQUÉS LUXURY REAL ESTATE")} <span aria-hidden="true">/</span> {t("GUANACASTE, COSTA RICA")}</p>
          <h1 id="hacienda-title">Hacienda Pinilla</h1>
          <p>{t("Private residences and homesites on Costa Rica’s Pacific coast.")}</p>
          <a href="#opportunities-title" className={styles.heroCta}>{t("View homes and homesites")} <ArrowDownRight size={18} aria-hidden="true" /></a>
        </div>
        <div className={styles.heroBrand}>HACIENDA PINILLA <span>—</span> {t("PRESENTED BY MARQUÉS")}</div>
      </section>

      <section className={styles.opportunities} aria-labelledby="opportunities-title">
        <div className={styles.sectionHeading}><h2 id="opportunities-title">{t("Private residences")} <em>{t("and homesites")}</em></h2><p className={styles.sectionNote}>{t("Property details, pricing and availability are confirmed privately through Marqués.")}</p></div>
        <FeaturedPropertyCards opportunities={localizedOpportunities} locale={locale} />
        <p className={styles.availability}>{t("Selected opportunities shown for preliminary review. No representation is made regarding current availability or included amenity memberships.")}</p>
      </section>

      <section className={styles.intro} id="discover" aria-labelledby="estate-intro">
        <div className={styles.introLabel}><span>01</span> {t("THE DESTINATION")}</div>
        <div>
          <h2 id="estate-intro">{t("An entire world,")}<br /><em>{t("within the gates.")}</em></h2>
          <p>{t("Set along Costa Rica's Pacific coast, Hacienda Pinilla spans more than 4,500 gated acres. Distinct residential neighborhoods, recreational facilities and a natural coastal landscape create a setting designed for a more considered way of life.")}</p>
          <p className={styles.smallNote}>{t("The estate includes controlled entrances and a security office. Specific access privileges and services vary by community and membership.")}</p>
        </div>
      </section>

      <section className={styles.stats} aria-label="Estate highlights">
        {estateHighlights.map(item => <div key={item.label}><strong>{item.number}</strong><span>{t(item.label)}</span></div>)}
      </section>

      <section className={styles.mapSection} aria-labelledby="map-title">
        <div className={styles.mapHeading}>
          <div><p className={styles.kickerDark}>{t("EXPLORE THE ESTATE")}</p><h2 id="map-title">{t("See the bigger picture.")}</h2></div>
          <p>{t("Discover the scale of Hacienda Pinilla, from its Pacific coastline and natural corridors to its interconnected residential and recreational areas.")}</p>
        </div>
        <figure className={styles.mapFigure}>
          <img src={photos.map} alt={t("Official Hacienda Pinilla estate trail map, showing the coastline, internal routes and landscape")} loading="lazy" />
          <figcaption>{t("Official estate and mountain-bike trail map. Trail routes are highlighted; this is not a residential lot plan.")}</figcaption>
        </figure>
        <details className={styles.mapDetails}>
          <summary>{t("View larger map")} <ArrowUpRight size={16} aria-hidden="true" /></summary>
          <div className={styles.mapZoom}><img src={photos.map} alt={t("Enlarged Hacienda Pinilla estate and trails map")} loading="lazy" /></div>
        </details>
      </section>

      <section className={styles.golfSection} aria-labelledby="golf-title">
        <div className={styles.golfImageWrap}><img src={photos.golf} alt={t("The championship golf course at Hacienda Pinilla")} loading="lazy" /></div>
        <div className={styles.golfCopy}>
          <p className={styles.kicker}>02 <span aria-hidden="true">/</span> {t("THE SIGNATURE EXPERIENCE")}</p>
          <h2 id="golf-title">{t("Championship golf.")}<br /><em>{t("Designed by Mike Young.")}</em></h2>
          <p>{t("An 18-hole, par-72 championship course stretching up to 7,200 yards, shaped by acclaimed golf architect Mike Young to follow the natural contours of Hacienda Pinilla.")}</p>
          <div className={styles.golfFacts}><div><strong>18</strong><span>{t("HOLES")}</span></div><div><strong>PAR 72</strong><span>{t("CHAMPIONSHIP COURSE")}</span></div><div><strong>7,200</strong><span>{t("YARDS · UP TO")}</span></div></div>
          <p className={styles.golfFootnote}>{t("The course has been recognized through the Audubon Cooperative Sanctuary Program.")}</p>
        </div>
      </section>

      <section className={styles.lifestyle} aria-labelledby="lifestyle-title">
        <div className={styles.sectionHeading}><p className={styles.kickerDark}>03 / {t("THE LIFESTYLE")}</p><h2 id="lifestyle-title">{t("A different rhythm")}<br /><em>{t("of coastal living.")}</em></h2></div>
        <div className={styles.lifestyleGrid}>
          <figure className={styles.lifestyleImage}><img src={photos.beach} alt={t("Hacienda Pinilla Beach Club at sunset")} loading="lazy" /><figcaption>{t("THE BEACH CLUB")}</figcaption></figure>
          <div className={styles.lifestyleText}><h3>{t("Everything, in its own time.")}</h3><p>{t("Beachfront relaxation, golf, horseback riding, tennis, pickleball, surfing and trails through Guanacaste's distinctive landscapes.")}</p><p>{t("Whether you're searching for a family retreat or a lasting connection to Costa Rica, the lifestyle extends well beyond the front door.")}</p></div>
        </div>
      </section>

      <section className={styles.contact} aria-labelledby="contact-title">
        <p className={styles.kicker}>{t("YOUR PRIVATE ADVISOR IN COSTA RICA")}</p>
        <h2 id="contact-title">{t("Discover Hacienda Pinilla")}<br /><em>{t("through Marqués.")}</em></h2>
        <p>{t("For property information, private viewings and a thoughtful introduction to Costa Rica's luxury residential market, begin a conversation with our team.")}</p>
        <div className={styles.contactActions}>
          <EnquiryButton kind="real-estate" subject="Hacienda Pinilla" className={styles.contactButton}>{t("Private enquiry")} <ArrowUpRight size={18} aria-hidden="true" /></EnquiryButton>
          <WhatsAppLink message={t("Hello Marqués, I would like to explore Hacienda Pinilla real estate.")} target="_blank" rel="noopener noreferrer" className={styles.contactSecondary}>{t("Speak with Marqués on WhatsApp")}</WhatsAppLink>
        </div>
        <div className={styles.back}><MapPin size={15} aria-hidden="true" /> Santa Cruz, Guanacaste, Costa Rica <span aria-hidden="true">·</span> <Link href="/real-estate">{t("Explore Marqués Real Estate")}</Link></div>
      </section>
    </main>
    <ResidencyFooter />
  </div>
}
