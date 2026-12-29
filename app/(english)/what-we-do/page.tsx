import { LocaleLink as Link } from "@/components/locale-link"
import { ArrowUpRight } from "lucide-react"
import { T } from "@/components/language-provider"
import { SeoImage } from "@/components/seo-image"
import { JsonLd } from "@/components/json-ld"
import { SiteHeader } from "@/components/site-header"
import { absoluteUrl, breadcrumbSchema, createMetadata, webPageSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import s from "./what-we-do.module.css"

export const metadata = createMetadata({
  title: "Capabilities",
  description:
    "Residence coordination, investment origination, real asset structuring and capital readiness for private clients and institutional mandates in Costa Rica.",
  path: "/what-we-do",
})

const capabilities = [
  {
    title: "Residence Coordination",
    body: "Identify the relevant residence pathway, outline documentation and coordinate the application process with qualified professionals where required.",
  },
  {
    title: "Real Asset Structuring",
    body: "Helps structure assets and project concepts so legal, financial and strategic considerations can be reviewed coherently.",
  },
  {
    title: "Investment Evaluation",
    body: "Review asset fundamentals, financial assumptions, risks and diligence priorities to support an informed investment decision.",
  },
  {
    title: "Capital Readiness & Coordination",
    body: "Organize documentation, capital requirements and transaction milestones, coordinating the parties needed for the agreed mandate.",
  },
]

export default function WhatWeDoPage() {
  const description = "Residence coordination, investment origination, real asset structuring and capital readiness for private clients and institutional mandates in Costa Rica."
  return (
    <main className={s.page}>
      <JsonLd data={[
        {
          ...webPageSchema({ title: "Capabilities", description, path: "/what-we-do" }),
          mainEntity: { "@id": absoluteUrl("/what-we-do#service") },
        },
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Capabilities", path: "/what-we-do" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": absoluteUrl("/what-we-do#service"),
          url: absoluteUrl("/what-we-do"),
          name: "Private client coordination and investment advisory",
          mainEntityOfPage: { "@id": absoluteUrl("/what-we-do#webpage") },
          provider: { "@id": absoluteUrl("/#organization") },
          areaServed: "Costa Rica",
          description: "Residence coordination and investment advisory capabilities, including asset documentation, evaluation, structuring and capital readiness.",
        },
      ]} />
      <SiteHeader />

      <section className={s.hero} aria-labelledby="capabilities-title">
        <div className={s.heroCopy}>
          <p className={s.eyebrow}><T>Capabilities</T></p>
          <h1 id="capabilities-title"><T>Advisory capabilities from initial assessment to local execution.</T></h1>
          <p><T>We define the work required for each mandate: residence coordination for private clients and disciplined origination, analysis and structuring for investment engagements.</T></p>
        </div>
        <figure className={s.heroImage}>
          <SeoImage src="/images/optimized/architecture-interior-1400.webp" alt="Contemporary architectural interior with natural materials" sizes="(max-width: 760px) 100vw, 48vw" fetchPriority="high" loading="eager" />
        </figure>
      </section>

      <section className={s.capabilitySection} aria-labelledby="capability-list-title">
        <div className={s.capabilityIntro}>
          <p className={s.eyebrow}><T>Capabilities</T></p>
          <h2 id="capability-list-title"><T>What We Do</T></h2>
        </div>
        <ol className={s.capabilityList}>
          {capabilities.map(({ title, body }, index) => (
            <li key={title}>
              <span className={s.number} aria-hidden="true">0{index + 1}</span>
              <h3><T>{title}</T></h3>
              <p><T>{body}</T></p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.cta} aria-labelledby="framework-cta">
        <div>
          <p className={s.eyebrow}><T>Investment Framework</T></p>
          <h2 id="framework-cta"><T>From opportunity to institutional readiness.</T></h2>
        </div>
        <Link href="/investment-framework" className={s.ctaLink}><T>Explore the Investment Framework</T><ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>

      <p className={s.disclaimer}><T>{siteConfig.disclaimer}</T></p>
    </main>
  )
}
