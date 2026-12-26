import { WhatsAppLink } from "@/components/whatsapp-link"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { EnquiryButton } from "@/components/enquiry-provider"
import { SiteHeader } from "@/components/site-header"
import { insightsCopy, insightsImage, insightsPath, secondBasePath } from "@/lib/insights-copy"
import { localePath, type Locale } from "@/lib/i18n/config"
import { taxInsight } from "@/lib/tax-insight"
import studies from "@/lib/second-base-studies.json"
import { siteConfig } from "@/lib/site"
import s from "./editorial.module.css"

function EditorialBrandBadge() {
  return <span className={s.brandBadge} aria-hidden="true">
    <Image src={siteConfig.displayLogo.src} alt="" width={siteConfig.displayLogo.width} height={siteConfig.displayLogo.height} sizes="112px" />
  </span>
}

export function EditorialPage({ locale, article = false }: { locale: Locale; article?: boolean }) {
  const copy = insightsCopy[locale]
  const whatsappMessage = copy.whatsapp

  const secondBase = {
    path: localePath(secondBasePath, locale),
    title: copy.title,
    description: copy.intro,
    cover: { src: insightsImage, alt: "", width: 1400, height: 933 },
  }
  const features = locale === "en" ? [taxInsight, ...studies, secondBase] : [secondBase]

  return <>
    <SiteHeader />
    <main id="main-content" className={`${s.page}${article ? "" : ` ${s.belowHeader}`}`}>
      <div className={s.masthead}>
        {article ? <Link href={localePath(insightsPath, locale)}>{copy.name}</Link> : null}
        <h1>{article ? copy.title : copy.name}</h1>
        <p>{article ? copy.intro : copy.indexIntro}</p>
      </div>
      {article ? <>
        <div className={s.coverMedia}>
          <Image className={s.cover} src={insightsImage} alt="" width={1400} height={933} sizes="(max-width: 1100px) 94vw, 1100px" preload />
          <EditorialBrandBadge />
        </div>
        <article className={s.reader}>
          {copy.sections.map(section => <section key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>)}
          <div className={s.links}>
            <Link href={localePath("/residency", locale)}>{copy.residence}</Link>
            <Link href={localePath("/real-estate", locale)}>{copy.property}</Link>
          </div>
        </article>
        <section className={s.contact}>
          <h2>{copy.consultTitle}</h2>
          <p>{copy.service}</p>
          <EnquiryButton className={s.primary}>{copy.consult}</EnquiryButton>
          <WhatsAppLink message={whatsappMessage}>{copy.consult} · WhatsApp</WhatsAppLink>
          <a href={`mailto:${siteConfig.email}`}>{copy.email}</a>
        </section>
      </> : <div className={s.features}>
        {features.map(({ path, title, description, cover }, index) => (
          <Link className={s.feature} key={path} href={path}>
            <div className={s.featureMedia}>
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                className={`${s.featureImage}${cover.src !== insightsImage ? ` ${s.brandedFeatureImage}` : ""}`}
                sizes="(max-width: 760px) 94vw, 620px"
                preload={index === 0}
              />
              {cover.src === insightsImage && <EditorialBrandBadge />}
            </div>
            <div className={s.featureCopy}>
              <h2>{title}</h2>
              <p>{description}</p>
              <ArrowUpRight aria-hidden="true" className={s.featureArrow} size={20} />
            </div>
          </Link>
        ))}
      </div>}
    </main>
  </>
}
