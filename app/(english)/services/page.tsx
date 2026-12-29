import { LocaleLink as Link } from "@/components/locale-link"
import { ArrowUpRight } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { T, Localized } from "@/components/language-provider"
import { SeoImage } from "@/components/seo-image"
import { EnquiryButton } from "@/components/enquiry-provider"
import { ResidencyFooter } from "@/components/residency-editorial"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbSchema, createMetadata, webPageSchema } from "@/lib/seo"
import h from "../home.module.css"
import s from "./services.module.css"

const seo = {
  title: "Private Client Services in Costa Rica",
  description: "Private client advisory in Costa Rica: residence pathways, property acquisition advisory, concierge and individually scoped professional coordination.",
  path: "/services",
  image: "/images/private-client/service-residence.webp",
}
export const metadata = createMetadata(seo)

const services = [
  {
    name: "Residence", id: "residence", image: "service-residence",
    alt: "Illustrative couple arriving at a contemporary tropical residence",
    description: "Residency by investment and other residence pathways: profile review, document preparation and coordination of the application with qualified professionals where required.",
    focus: "Pathway assessment / Document coordination", cta: "Explore residence pathways", href: "/residency",
  },
  {
    name: "Real Estate", id: "real-estate", image: "service-real-estate",
    alt: "Illustrative penthouse interior with a green highland city outlook",
    description: "Private property acquisition advisory, considering the intended use, location, investment objectives and documentation before a purchase decision.",
    focus: "Property review / Acquisition coordination", cta: "Explore our real asset approach", href: "/real-estate",
  },
  {
    name: "Concierge", id: "concierge", image: "service-concierge",
    alt: "Illustrative private-client assistance in a quiet hospitality lounge",
    description: "On-demand assistance with relocation arrangements, local introductions and practical coordination, individually scoped to your needs.",
    focus: "Local introductions / Individual priorities", cta: "Begin a private conversation", href: null,
  },
  {
    name: "Additional Services", id: "additional-services", image: "service-support",
    alt: "Illustrative private-client coordination near Costa Rica's National Theatre",
    description: "On-demand coordination with qualified independent professionals for legal, tax, banking, fiduciary and related matters. Scope, availability and fees are agreed separately.",
    focus: "Professional relationships / Coordinated review", cta: "Discuss your requirements", href: null,
  },
]

export default function ServicesPage() {
  return <div className={h.page + " " + s.page}>
    <SiteHeader />
    <JsonLd data={[webPageSchema(seo), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])]} />
    <main>
      <section className={s.intro} aria-labelledby="services-heading">
        <div className={h.container}>
          <p className={h.eyebrow}><T>PRIVATE CLIENT ADVISORY</T></p>
          <h1 id="services-heading"><T>Private Client Services in Costa Rica</T></h1>
          <p className={s.lead}><T>Explore residence, property acquisition and individually scoped support for your family in Costa Rica.</T></p>
          <Localized as="nav" className={s.index} aria-label="Private client service directory">
            {services.map((service,index) => <Link href={"#" + service.id} key={service.id}><span>0{index+1}</span><T>{service.name}</T></Link>)}
          </Localized>
        </div>
      </section>
      <Localized as="section" className={s.directory} aria-label="Services">
        <div className={h.container}>
          <div className={h.serviceDirectory}>
            {services.map((service,index) => <article id={service.id} key={service.id} className={h.serviceRow + " " + s.row}>
              <div className={h.serviceMedia + " " + s.media}><SeoImage src={"/images/private-client/" + service.image + ".webp"} alt={service.alt} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} /></div>
              <div className={h.serviceCopy}>
                <div className={h.serviceTitle}><span className={h.smallNumber}>0{index+1}</span><h2><T>{service.name}</T></h2></div>
                <p><T>{service.description}</T></p><p className={h.serviceFocus}><T>{service.focus}</T></p>
                {service.href ? <Link className={h.textLink} href={service.href}><T>{service.cta}</T><ArrowUpRight size={17} aria-hidden="true" /></Link>
                  : <EnquiryButton kind="general" className={h.textLink}><T>{service.cta}</T><ArrowUpRight size={17} aria-hidden="true" /></EnquiryButton>}
              </div>
            </article>)}
          </div>
          <p className={s.note}><T>Legal, tax, immigration, fiduciary and other regulated services are provided by the corresponding qualified professionals where required.</T></p>
        </div>
      </Localized>
      <section id="development" className={s.institutional} aria-labelledby="development-heading">
        <div className={h.container}>
          <p className={h.eyebrow}><T>INSTITUTIONAL &amp; DEVELOPMENT</T></p>
          <article className={h.developmentFeature + " " + s.development}>
            <div className={h.developmentMedia}><SeoImage src="/images/private-client/service-development.webp" alt="Illustrative architectural model and development coordination discussion" loading="lazy" /><span><T>Development coordination · Illustrative concept</T></span></div>
            <div className={h.developmentCopy}>
              <h2 id="development-heading"><T>Looking for institutional investment advisory?</T></h2>
              <p><T>For development, real asset structuring and capital mandates, explore our separate investment advisory practice.</T></p>
              <Link className={h.textLink} href="/what-we-do"><T>Explore Investment Capabilities</T><ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </article>
        </div>
      </section>
    </main>
    <ResidencyFooter />
  </div>
}
