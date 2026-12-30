"use client"

import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { inquiryCopy } from "./inquiry-copy"
import { InstitutionalInquiryForm } from "./inquiry-form"
import s from "./institutional-inquiry.module.css"

export function InstitutionalInquiryExperience() {
  const {locale} = useLanguage()
  const c = inquiryCopy[locale]
  return <section className={s.inquiry} aria-labelledby="inquiry-title">
    <div className={s.container}>
      <div className={s.heading}>
        <p className={s.eyebrow}>{c.eyebrow}</p>
        <h1 id="inquiry-title">{c.title}</h1>
        <span className={s.rule} aria-hidden="true"/>
        <p className={s.intro}>{c.intro}</p>
        <div className={s.details}><h2>{c.nextTitle}</h2><p>{c.nextBody}</p></div>
        <div className={s.contact}><h2>{c.emailTitle}</h2><p>{c.emailBody}</p><a href="mailto:presidencia@marquescr.com" className={s.contactLink}>presidencia@marquescr.com <ArrowUpRight size={18} aria-hidden="true"/></a></div>
      </div>
      <InstitutionalInquiryForm/>
    </div>
  </section>
}
