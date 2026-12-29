import { LocaleLink as Link } from "@/components/locale-link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { T } from "@/components/language-provider"
import { SeoImage } from "@/components/seo-image"
import { JsonLd } from "@/components/json-ld"
import { SiteHeader } from "@/components/site-header"
import { breadcrumbSchema, createMetadata } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import s from "./who-we-serve.module.css"

export const metadata = createMetadata({
  title: "Private Clients & Investment Structuring | Marqués Costa Rica",
  absoluteTitle: true,
  description:
    "Costa Rica residency by investment for high-net-worth families and global mobility firms, plus real asset origination, advisory and investment structuring.",
  path: "/who-we-serve",
  image: "/costa-rica-forest.jpg",
})

const privateAudiences = [
  {
    title: "High-net-worth individuals and families",
    body: "For families establishing a second base or long-term presence in Costa Rica, we manage the residency-by-investment process, coordinate qualified local professionals and help align property decisions with your personal objectives. Additional private client services are available on request.",
    href: "/residency",
    action: "Explore residency by investment",
  },
  {
    title: "Global mobility and private wealth firms",
    body: "For international residence and citizenship advisers, relocation specialists, private banks and wealth advisory firms seeking a trusted Costa Rica execution partner. Marqués coordinates residence pathways and local delivery for the individuals and families you advise.",
    href: "/partners",
    action: "Explore a local partnership",
  },
  {
    title: "Real estate brokers and developers",
    body: "For professionals who serve international property buyers. We complement your client relationship with residency planning and process coordination, so buyers can consider the implications of an investment before committing.",
    href: "/partners",
    action: "Partner with Marqués",
  },
]

const investmentAudiences = [
  {
    title: "Asset owners",
    body: "For owners of income-producing real assets seeking a disciplined assessment of value, financial performance, risk and strategic alternatives, with preparation for private capital review where appropriate.",
    href: "/institutional-inquiry",
    action: "Discuss your asset",
  },
  {
    title: "Developers and sponsors",
    body: "For developers, project sponsors and business owners who need opportunity origination, financial analysis, investment structuring, diligence preparation, phasing and capital-facing materials.",
    href: "/institutional-inquiry",
    action: "Discuss project structuring",
  },
  {
    title: "Family offices, private capital and institutional investors",
    body: "For family offices, funds and other qualified investors assessing selected real assets in Costa Rica, including industrial and logistics assets, hospitality, commercial property and development. We support evaluation, local diligence coordination and structuring.",
    href: "/capital-partners",
    action: "Explore capital relationships",
  },
  {
    title: "Fiduciary, banking and legal stakeholders",
    body: "For independent professional counterparties whose expertise is required to coordinate legal, financial, governance, risk and transaction matters within a defined engagement.",
    href: "/institutional-inquiry",
    action: "Discuss professional coordination",
  },
]

type Audience = (typeof privateAudiences)[number]

function AudienceList({ audiences }: { audiences: readonly Audience[] }) {
  return (
    <ol className={s.audienceList}>
      {audiences.map(({ title, body, href, action }, index) => (
        <li key={title}>
          <span className={s.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div className={s.audienceCopy}>
            <h3><T>{title}</T></h3>
            <p><T>{body}</T></p>
            <Link href={href} className={s.audienceLink}>
              <T>{action}</T><ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function WhoWeServePage() {
  return (
    <main className={s.page}>
      <JsonLd data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Who We Serve", path: "/who-we-serve" },
      ])} />
      <SiteHeader />

      <section className={s.hero} aria-labelledby="who-we-serve-title">
        <div className={s.heroCopy}>
          <p className={s.eyebrow}><T>Who We Serve</T></p>
          <h1 id="who-we-serve-title"><T>Private client advisory and investment structuring in Costa Rica.</T></h1>
          <p className={s.heroIntro}><T>Marqués guides high-net-worth individuals and globally mobile families through residency by investment, serves as a local execution partner for international advisory firms, and helps asset owners, sponsors and investors evaluate and structure real asset opportunities.</T></p>
          <div className={s.heroActions}>
            <a href="#private-client-advisory" className={s.heroLink}><T>Private Client Advisory</T><ArrowDown size={15} aria-hidden="true" /></a>
            <a href="#investment-structuring" className={s.heroLink}><T>Investment Advisory & Structuring</T><ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <figure className={s.heroImage}>
          <SeoImage src="/costa-rica-forest.jpg" alt="Suspension bridge through Costa Rica's Monteverde cloud forest" sizes="(max-width: 800px) 100vw, 48vw" fetchPriority="high" loading="eager" />
        </figure>
      </section>

      <section id="private-client-advisory" className={`${s.audiences} ${s.privateClients}`} aria-labelledby="private-clients-title">
        <div className={s.sectionIntro}>
          <p className={s.eyebrow}><T>Private Client Advisory</T></p>
          <h2 id="private-clients-title"><T>For globally mobile families and their advisers.</T></h2>
          <p><T>Personal objectives come first. We coordinate the residence journey from the initial review of investment options and documentation to local execution with the appropriate professionals.</T></p>
        </div>
        <AudienceList audiences={privateAudiences} />
        <p className={s.scope}><T>Residence decisions remain subject to the competent authorities. Legal, tax, banking and other specialist services are independently scoped and coordinated with qualified professionals.</T></p>
      </section>

      <section id="investment-structuring" className={`${s.audiences} ${s.institutional}`} aria-labelledby="investment-audiences-title">
        <div className={s.sectionIntro}>
          <p className={s.eyebrow}><T>Investment Advisory & Structuring</T></p>
          <h2 id="investment-audiences-title"><T>For real assets and capital entering Costa Rica.</T></h2>
          <p><T>Our investment framework connects origination, financial analysis, asset and risk assessment, due diligence preparation and structuring. We help bring opportunities to a decision-ready stage with institutional discipline.</T></p>
        </div>
        <AudienceList audiences={investmentAudiences} />
        <Link href="/investment-framework" className={s.frameworkLink}><T>Explore the Investment Framework</T><ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>

      <section className={s.cta} aria-labelledby="who-we-serve-cta">
        <div>
          <p className={s.eyebrow}><T>A private conversation</T></p>
          <h2 id="who-we-serve-cta"><T>Start with your objectives.</T></h2>
        </div>
        <div className={s.ctaActions}>
          <Link href="/contact" className={s.ctaLink}><T>Private Client Enquiry</T><ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/partners" className={s.ctaLink}><T>Explore a local partnership</T><ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href="/institutional-inquiry" className={s.ctaLink}><T>Institutional Inquiry</T><ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <p className={s.disclaimer}><T>{siteConfig.disclaimer}</T></p>
    </main>
  )
}
