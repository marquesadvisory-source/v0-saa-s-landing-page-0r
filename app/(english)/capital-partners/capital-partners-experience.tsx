"use client"

import { LocaleLink as Link } from "@/components/locale-link"
import { ArrowUpRight } from "lucide-react"
import { T, useLanguage } from "@/components/language-provider"
import { SeoImage } from "@/components/seo-image"
import { siteConfig } from "@/lib/site"
import { capitalPartnersCopy } from "./capital-partners-copy"
import s from "./capital-partners.module.css"

export function CapitalPartnersExperience() {
  const { locale, t } = useLanguage()
  const text = (key: string) => locale === "en" ? key : capitalPartnersCopy[key]?.[locale === "es" ? 0 : locale === "fr" ? 1 : 2] ?? t(key)

  return <>
    <section className={s.hero} aria-labelledby="capital-title">
      <div className={`${s.container} ${s.heroCopy}`}>
        <p className={s.eyebrow}>{text("CAPITAL PARTNERS")}</p>
        <h1 id="capital-title">{text("Capital relationships for real assets in Costa Rica.")}</h1>
        <p className={s.introduction}>{text("For family offices, private investors and institutional capital allocators seeking a local advisory relationship in Costa Rica.")}</p>
      </div>
      <div className={s.heroImage}>
        <SeoImage src="/architecture-interior.jpg" alt={text("Contemporary architecture with natural materials and open living spaces")} sizes="100vw" fetchPriority="high" />
      </div>
    </section>

    <section className={`${s.container} ${s.opportunitySection}`} aria-label={text("Capital partner perspective")}>
      <div className={s.opportunityColumn}>
        <p className={s.sectionLabel}>{text("OPPORTUNITY CONTEXT")}</p>
        <h2>{text("Start with your investment mandate.")}</h2>
        <p>{text("We seek to understand sector priorities, ticket range, investment horizon, risk appetite and capital structure before discussing relevant opportunities. Co-investment is considered only when appropriate and agreed.")}</p>
      </div>
      <div className={s.opportunityColumn}>
        <p className={s.sectionLabel}>{text("LOCAL PERSPECTIVE")}</p>
        <h2>{text("A defined local execution mandate.")}</h2>
        <p>{text("An agreed mandate may include origination, assessment, coordination of independent diligence and structuring support with relevant professional advisers.")}</p>
        <p>{text("Any future investment participation requires separate diligence, approvals and transaction documentation; this page is not an offer of securities or a fund.")}</p>
      </div>
    </section>

    <section className={s.cta} aria-labelledby="capital-inquiry-title">
      <div className={`${s.container} ${s.ctaInner}`}>
        <div>
          <p className={s.ctaEyebrow}>{text("PRIVATE CONVERSATION")}</p>
          <h2 id="capital-inquiry-title">{text("Begin with a capital conversation.")}</h2>
          <p>{text("Tell us about your investment mandate, objectives and preferred structure so we can identify whether there is a relevant fit.")}</p>
        </div>
        <Link href="/institutional-inquiry" className={s.ctaLink}>{text("Institutional Inquiry")}<ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className={s.disclaimer}>
      <p className={s.container}><T>{siteConfig.disclaimer}</T></p>
    </section>
  </>
}
