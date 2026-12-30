"use client"

import { ArrowUpRight } from "lucide-react"
import { LocaleLink as Link } from "@/components/locale-link"
import { useLanguage } from "@/components/language-provider"
import { investmentsCopy } from "./investments-copy"
import styles from "./investments.module.css"
import pageStyles from "@/app/(english)/residency/residency.module.css"

export function InvestmentsExperience() {
  const { locale } = useLanguage()
  const copy = investmentsCopy[locale]

  return (
    <main id="main-content" className={styles.main}>
      <section className={styles.hero} aria-labelledby="investments-title">
        <div className={`${pageStyles.container} ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{copy.eyebrow}</p>
            <h1 id="investments-title">{copy.title}</h1>
            <span className={styles.rule} aria-hidden="true" />
            <p className={styles.heroIntro}>{copy.intro}</p>
            <div className={styles.heroActions}>
              <Link href="/institutional-inquiry" className={styles.primary}>{copy.primaryAction}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link href="/projects" className={styles.heroLink}>{copy.opportunitiesAction}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>

          <div className={styles.profilePanel} id="work-with-marques" aria-labelledby="profiles-title">
            <h2 id="profiles-title">{copy.profilesTitle}</h2>
            <div className={styles.profileGrid}>
              {copy.profiles.map((profile, i) => (
                <article className={styles.profile} key={profile.label}>
                  <div className={styles.profileLabel}><span aria-hidden="true">0{i + 1}</span>{profile.label}</div>
                  <h3>{profile.title}</h3>
                  <p>{profile.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.opportunities} id="selected-opportunities" aria-labelledby="opportunities-title">
        <div className={pageStyles.container + " " + styles.catalogueBridge}>
          <div>
            <p className={pageStyles.eyebrow}>{copy.opportunitiesEyebrow}</p>
            <h2 id="opportunities-title">{copy.opportunitiesTitle}</h2>
          </div>
          <div>
            <p className={styles.catalogueCopy}>{copy.opportunitiesIntro}</p>
            <Link className={styles.textLink} href="/projects">{copy.allOpportunities}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className={styles.universe} id="investment-context" aria-labelledby="investment-universe-title">
        <div className={pageStyles.container}>
          <header className={styles.sectionHeading}>
            <div>
              <p className={pageStyles.eyebrow}>{copy.universeEyebrow}</p>
              <h2 id="investment-universe-title">{copy.universeTitle}</h2>
            </div>
            <p>{copy.universeIntro}</p>
          </header>
          <div className={styles.themes}>
            {copy.sectors.map((theme, index) => (
              <article key={theme.title} className={styles.theme}>
                <span className={styles.themeNumber} aria-hidden="true">0{index + 1}</span>
                <h3>{theme.title}</h3>
                <p>{theme.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.approach} aria-labelledby="investment-approach-title">
        <div className={`${pageStyles.container} ${styles.approachInner}`}>
          <div>
            <p className={pageStyles.eyebrow}>{copy.approachEyebrow}</p>
            <h2 id="investment-approach-title">{copy.approachTitle}</h2>
          </div>
          <div>
            <p>{copy.approachBody}</p>
            <div className={styles.approachLinks}>
              <Link className={styles.textLink} href="/investment-framework">{copy.frameworkAction}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              <Link className={styles.textLink} href="/capital-partners">{copy.capitalAction}<ArrowUpRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.inquiry} aria-labelledby="investment-inquiry-title">
        <div className={`${pageStyles.container} ${styles.inquiryInner}`}>
          <div>
            <h2 id="investment-inquiry-title">{copy.inquiryTitle}</h2>
            <p>{copy.inquiry}</p>
          </div>
          <Link href="/institutional-inquiry" className={styles.primary}>{copy.primaryAction}<ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
      </section>

      <aside className={styles.residencyBridge}>
        <div className={pageStyles.container}>
          <p>{copy.residencyIntro} <Link href="/residency/real-estate">{copy.residencyAction}<ArrowUpRight size={14} aria-hidden="true" /></Link></p>
        </div>
      </aside>
    </main>
  )
}
