import { T } from "@/components/language-provider"
import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { JsonLd } from "@/components/json-ld"
import { breadcrumbSchema, createMetadata, webPageSchema } from "@/lib/seo"
import { siteConfig } from "@/lib/site"
import { InstitutionalInquiryExperience } from "./inquiry-experience"
import s from "./institutional-inquiry.module.css"

const page = {
  title: "Institutional Investment Inquiry",
  description: "Discuss your Costa Rica investment mandate, development project or real asset objective privately with Marqués Advisory & Investments.",
  path: "/institutional-inquiry",
}
export const metadata: Metadata = createMetadata(page)
export default function InstitutionalInquiryPage() {
  return <>
    <JsonLd data={[
      breadcrumbSchema([{name:"Home",path:"/"},{name:"Institutional Inquiry",path:"/institutional-inquiry"}]),
      webPageSchema(page,"ContactPage"),
    ]}/>
    <SiteHeader/>
    <main className={s.page} id="main-content">
      <InstitutionalInquiryExperience/>
      <section className={s.disclaimer}><p className={s.container}><T>{siteConfig.disclaimer}</T></p></section>
    </main>
  </>
}
