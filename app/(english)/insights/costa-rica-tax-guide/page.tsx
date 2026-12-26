import { WhatsAppLink } from "@/components/whatsapp-link"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { JsonLd } from "@/components/json-ld"
import { EnquiryButton } from "@/components/enquiry-provider"
import { SiteHeader } from "@/components/site-header"
import { insightsPath } from "@/lib/insights-copy"
import { absoluteUrl, breadcrumbSchema, createMetadata, imageSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import { taxInsight } from "@/lib/tax-insight"
import s from "../editorial.module.css"

const { title, description, path, cover } = taxInsight
const url = absoluteUrl(path)
const baseMetadata = createMetadata({ title: "Costa Rica Tax Guide for Private Clients", description, path, image: cover.src })

export const metadata: Metadata = {
  ...baseMetadata,
  alternates: { canonical: url },
  openGraph: {
    ...baseMetadata.openGraph,
    type: "article",
    images: [{ url: absoluteUrl(cover.src), width: cover.width, height: cover.height, alt: cover.alt }],
  },
}

export default function CostaRicaTaxGuidePage() {
  const whatsappMessage = "Hello, I read the Costa Rica Tax Guide and would like a private consultation about Residency by Investment."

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
        <h1>{taxInsight.sectionLabel}</h1>
        <p>What internationally mobile families should know about wealth, inheritance and property taxes before investing or applying for residency in Costa Rica.</p>
        <p>{siteConfig.name}</p>
      </div>
      <figure className={s.articlePhoto}>
        <Image {...cover} sizes="(max-width: 1100px) 94vw, 1100px" preload />
        <figcaption>
          <a href="https://www.pexels.com/photo/spiral-notebook-and-paper-document-on-a-wooden-surface-7654592/">
            Photography by Pavel Danilyuk / Pexels
          </a>
        </figcaption>
      </figure>
      <article className={`${s.reader} ${s.taxReader}`}>
        <p>If you already own a home in Costa Rica, or plan to use the country as a second base, review three decisions together: how you hold the property, how you will use it and where your family has tax obligations.</p>
        <nav className={s.articleContents} aria-label="In this guide">
          <ul className={s.sources}>
            {taxInsight.sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
          </ul>
        </nav>
        {taxInsight.sections.map(({ id, title, paragraphs, sources }) => (
          <section key={id} id={id}>
            <p className={s.sectionLabel}>{taxInsight.sectionLabel}</p>
            <h2>{title}</h2>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            <ul className={s.sources} aria-label={`Sources for ${title}`}>
              {sources.map(({ label, url }) => <li key={url}><a href={url}>{label}</a></li>)}
            </ul>
          </section>
        ))}
        <p className={s.articleNote}>This guide is general information. For tax or succession decisions, obtain advice from qualified professionals in each relevant jurisdiction.</p>
      </article>
      <section className={s.contact}>
        <h2>Residency by Investment</h2>
        <p>Our Private Client team specializes in Costa Rica Residency by Investment. If you already own property or are planning to invest, we help you assess whether your investment may qualify and coordinate your application with Costa Rican immigration counsel.</p>
        <Link href="/residency">Explore Residency by Investment</Link>
        <EnquiryButton className={s.primary}>Request a private consultation</EnquiryButton>
        <WhatsAppLink message={whatsappMessage}>Book a private consultation on WhatsApp</WhatsAppLink>
        <a href={`mailto:${siteConfig.email}?subject=Costa%20Rica%20Residency%20by%20Investment`}>Contact by email</a>
      </section>
    </main>
  </>
}
