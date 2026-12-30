"use client"

import { LocaleLink as Link } from "@/components/locale-link"
import { ArrowUpRight } from "lucide-react"
import { T, useLanguage } from "@/components/language-provider"
import { siteConfig } from "@/lib/site"
import { capitalPartnersCopy } from "./capital-partners-copy"
import s from "./capital-partners.module.css"

const pillars = [
  {
    title: "Origination aligned with your mandate.",
    body: "We seek opportunities that match your defined sectors, investment size, horizon and risk profile. We help establish which assets and counterparties merit a closer look.",
  },
  {
    title: "A local point of coordination.",
    body: "Marqués can coordinate local counterparties, financial assessment and independent legal, technical and commercial diligence with the appropriate professionals.",
  },
  {
    title: "Structure and alignment over time.",
    body: "We explore transaction structures, responsibilities and execution conditions together. Where appropriate, an agreed mandate may also consider co-investment, subject to separate review and approvals.",
  },
]

export function CapitalPartnersExperience() {
  const { locale, t } = useLanguage()
  const text = (key: string) => locale === "en" ? key : capitalPartnersCopy[key]?.[locale === "es" ? 0 : locale === "fr" ? 1 : 2] ?? t(key)

  return <>
    <section className={s.hero} aria-labelledby="capital-title">
      <div className={s.container + " " + s.heroGrid}>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>{text("CAPITAL PARTNERS")}</p>
          <h1 id="capital-title">{text("A long-term investment relationship in Costa Rica.")}</h1>
          <p className={s.introduction}>{text("For capital partners seeking a local team to originate, evaluate and structure real asset investments. We work from your investment objectives, not a predetermined transaction.")}</p>
          <Link className={s.heroLink} href="/institutional-inquiry">{text("Discuss your investment mandate")}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <aside className={s.partnerPanel} aria-label={text("Who this relationship is for")}>
          <p className={s.panelLabel}>{text("PARTNERS WE SEEK")}</p>
          <h2>{text("Capital with a shared purpose.")}</h2>
          <ul>
            {[ "Family offices and private capital", "Funds and institutional allocators", "GPs, sponsors and strategic investors" ].map(item => <li key={item}>{text(item)}</li>)}
          </ul>
          <p>{text("Relationships are developed privately, based on complementary capabilities and agreed objectives.")}</p>
        </aside>
      </div>
    </section>

    <section className={s.container + " " + s.opportunitySection} aria-labelledby="partnership-value">
      <div className={s.sectionHeading}>
        <p className={s.sectionLabel}>{text("HOW WE WORK TOGETHER")}</p>
        <h2 id="partnership-value">{text("What Marqués brings to the relationship.")}</h2>
      </div>
      <div className={s.pillars}>
        {pillars.map((pillar, i) => <article key={pillar.title} className={s.opportunityColumn}>
          <p className={s.sectionLabel} aria-hidden="true">0{i + 1}</p>
          <h3>{text(pillar.title)}</h3>
          <p>{text(pillar.body)}</p>
        </article>)}
      </div>
      <p className={s.boundary}>{text("Each engagement is separately defined. No fund subscription, capital commitment or investment participation is implied by this page; any transaction is subject to diligence, approvals and appropriate documentation.")}</p>
      <Link className={s.secondaryLink} href="/investment-framework">{text("Review our AXIS™ investment framework")}<ArrowUpRight size={14} aria-hidden="true" /></Link>
    </section>

    <section className={s.cta} aria-labelledby="capital-inquiry-title">
      <div className={s.container + " " + s.ctaInner}>
        <div>
          <p className={s.ctaEyebrow}>{text("PRIVATE CONVERSATION")}</p>
          <h2 id="capital-inquiry-title">{text("Let’s establish a shared investment mandate.")}</h2>
          <p>{text("Tell us about your capital, investment thesis and preferred role in Costa Rica. We can discuss a potential local mandate in confidence.")}</p>
        </div>
        <Link href="/institutional-inquiry" className={s.ctaLink}>{text("Begin an institutional inquiry")}<ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
    </section>

    <section className={s.disclaimer}>
      <p className={s.container}><T>{siteConfig.disclaimer}</T></p>
    </section>
  </>
}
