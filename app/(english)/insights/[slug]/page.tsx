import { WhatsAppLink } from "@/components/whatsapp-link"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { JsonLd } from "@/components/json-ld"
import { EnquiryButton } from "@/components/enquiry-provider"
import { SiteHeader } from "@/components/site-header"
import { insightsPath } from "@/lib/insights-copy"
import studies from "@/lib/second-base-studies.json"
import { absoluteUrl, breadcrumbSchema, createMetadata, imageSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import s from "../editorial.module.css"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return studies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const study = studies.find(item => item.slug === slug)
  if (!study) notFound()
  const { title, description, path, cover } = study
  const metadata = createMetadata({ title, description, path, image: cover.src })
  return {
    ...metadata,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      images: [{ url: absoluteUrl(cover.src), width: cover.width, height: cover.height, alt: cover.alt }],
    },
  }
}

export default async function StudyPage({ params }: Props) {
  const { slug } = await params
  const study = studies.find(item => item.slug === slug)
  if (!study) notFound()
  const { title, description, path, intro, cover, sections } = study
  const url = absoluteUrl(path)
  const whatsappMessage = `Hello, I read ${title} in Marqués Insights and would like to discuss Costa Rica residency.`

  return <>
    <SiteHeader />
    <main id="main-content" className={`${s.page} ${s.belowHeader}`}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title,
        description,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        author: { "@type": "Organization", name: siteConfig.name, url: absoluteUrl() },
        publisher: { "@id": absoluteUrl("/#organization") },
        image: { ...imageSchema(cover.src, cover.alt), width: cover.width, height: cover.height },
      }} />
      <JsonLd data={breadcrumbSchema([{ name: "Insights", path: insightsPath }, { name: title, path }])} />
      <div className={s.masthead}>
        <Link href={insightsPath}>Insights</Link>
        <h1>{title}</h1>
        <p>{description}</p>
        <p>{siteConfig.name}</p>
      </div>
      <figure className={s.articlePhoto}>
        <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes="(max-width: 1100px) 94vw, 1100px" preload />
        <figcaption><a href={cover.creditUrl}>Photography by {cover.credit} / Pexels</a></figcaption>
      </figure>
      <article className={`${s.reader} ${s.taxReader}`}>
        <p>{intro}</p>
        <nav className={s.articleContents} aria-label="In this study">
          <ul className={s.sources}>
            {sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ul>
        </nav>
        {sections.map(({ id, title: sectionTitle, paragraphs, sources }) => (
          <section key={id} id={id}>
            <p className={s.sectionLabel}>{title}</p>
            <h2>{sectionTitle}</h2>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <ul className={s.sources} aria-label={`Sources for ${sectionTitle}`}>
              {sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
            </ul>
          </section>
        ))}
        <p className={s.articleNote}>This study is general information. Verify rules, service availability and property-specific conditions with the relevant authorities and qualified professionals.</p>
      </article>
      <section className={s.contact}>
        <h2>Residency by Investment</h2>
        <p>Our Private Client team helps you evaluate your plans for Costa Rica and coordinates your residency review and application with qualified immigration counsel.</p>
        <Link href="/residency">Explore Residency by Investment</Link>
        <EnquiryButton className={s.primary}>Request a private consultation</EnquiryButton>
        <WhatsAppLink message={whatsappMessage}>Request a private consultation on WhatsApp</WhatsAppLink>
        <a href={`mailto:${siteConfig.email}`}>Contact by email</a>
      </section>
    </main>
  </>
}
