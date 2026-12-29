import { T } from "@/components/language-provider"
import { LocaleLink as Link } from "@/components/locale-link"
import { ArrowUpRight } from "lucide-react"
import { pageSeo } from "@/lib/page-seo"
import { JsonLd } from "@/components/json-ld"
import { SiteHeader } from "@/components/site-header"
import { SeoImage } from "@/components/seo-image"
import { breadcrumbSchema, createMetadata, webPageSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import s from "./about.module.css"

export const metadata = createMetadata(pageSeo["/about"])

export default function AboutPage() {
  return <>
    <JsonLd data={[webPageSchema(pageSeo["/about"], "AboutPage"), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Platform", path: "/about" }])]} />
    <SiteHeader />
    <main className={s.page} id="main-content">
      <section className={s.hero}>
        <SeoImage src="/costa-rica-coast.jpg" alt="Pacific coastline in Costa Rica" loading="eager" fetchPriority="high" sizes="100vw" />
        <div className={s.container + " " + s.heroCopy}>
          <p className={s.eyebrow}><T>ABOUT MARQUÉS ADVISORY &amp; INVESTMENTS</T></p>
          <h1><T>A Costa Rica-based advisory firm for private clients and institutional investors.</T></h1>
          <p><T>Marqués brings together private client advisory and investment advisory and structuring in Costa Rica, guided by discretion, clarity and disciplined local execution.</T></p>
        </div>
      </section>

      <section className={s.practiceSection} aria-labelledby="practice-title">
        <div className={s.container}>
          <p className={s.sectionLabel}><T>ONE FIRM. TWO CONNECTED PRACTICES.</T></p>
          <h2 id="practice-title"><T>Distinct needs. One local perspective.</T></h2>
          <div className={s.practiceGrid}>
            <Link className={s.practice} href="/residency">
              <span className={s.practiceEyebrow}><T>PRIVATE CLIENTS</T></span>
              <h3><T>Private Client Advisory</T></h3>
              <p><T>We guide high-net-worth individuals and families through residency and property decisions, and support global mobility advisers with local execution.</T></p>
              <span className={s.practiceLink}><T>Explore the private-client practice</T><ArrowUpRight size={17} aria-hidden="true" /></span>
            </Link>
            <Link className={s.practice} href="/capital-partners">
              <span className={s.practiceEyebrow}><T>INSTITUTIONAL</T></span>
              <h3><T>Investment Advisory &amp; Structuring</T></h3>
              <p><T>We help asset owners, developers, family offices and investors assess opportunities, organize diligence and develop investment structures suited to the mandate.</T></p>
              <span className={s.practiceLink}><T>Explore capital relationships</T><ArrowUpRight size={17} aria-hidden="true" /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className={s.contextSection} aria-labelledby="context-title">
        <div className={s.container + " " + s.contextGrid}>
          <div>
            <p className={s.sectionLabel}><T>ROOTED IN COSTA RICA</T></p>
            <h2 id="context-title"><T>Local context.<br />International outlook.</T></h2>
          </div>
          <div className={s.copy}>
            <p><T>Our role is to clarify objectives, identify the relevant local expertise and coordinate the agreed scope of work throughout the engagement.</T></p>
            <p><T>Each relationship starts with understanding the client’s circumstances. We distinguish the advisory mandate from the independent professional services required to execute it.</T></p>
            <p className={s.note}><T>Legal, tax, immigration, fiduciary and other regulated services are provided by the corresponding qualified professionals where required.</T></p>
          </div>
        </div>
      </section>

      <div className={s.disclaimer}><p className={s.container}><T>{siteConfig.disclaimer}</T></p></div>
    </main>
  </>
}
