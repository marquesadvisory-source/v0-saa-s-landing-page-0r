"use client"

import { useEffect, useState, type FormEvent } from "react"
import Script from "next/script"
import { ArrowUpRight } from "lucide-react"
import { LocaleLink as Link } from "@/components/locale-link"
import { useLanguage } from "@/components/language-provider"
import { localePath } from "@/lib/i18n/config"
import { inquiryCopy } from "./inquiry-copy"
import s from "./institutional-inquiry.module.css"

// Zoho CRM web-to-lead public embed parameters, generated specifically for this form.
// These values identify the public form; no CRM OAuth credential is exposed.
const formId = "7571616000000789007"
const formName = "WebToLeads" + formId
const zohoAction = "https://crm.zoho.com/crm/WebToLeadForm"
const publicForm = {
  xnQsjsdp: "65f22809f5c87097fc4d05598d234dd9db31d7340a7a75d73d6d98a08a6d57b0",
  xmIwtLD: "df9345c6aa395b81e9905c7836ac71072bbe8f3da65ec09eab04e3c8a1551c8ae994d214584559258c58868cc7b92e31",
  actionType: "TGVhZHM=",
}
const profileValues = ["Private investor / LP","Developer / GP","Family office / Fund","Asset or business owner","Other institutional partner"]
const objectiveValues = ["Acquire or invest in real assets","Structure a development project","Explore capital or strategic partnership","Consider sale, recapitalization or expansion","General institutional inquiry"]
const sectorValues = ["Industrial & logistics","Strategic real estate","Hospitality","Income-producing assets / infrastructure","Other / multiple sectors"]
const horizonValues = ["Within 6 months","6–12 months","12+ months","Exploring opportunities"]

export function InstitutionalInquiryForm() {
  const {locale} = useLanguage()
  const c = inquiryCopy[locale]
  const [profile,setProfile] = useState("")
  const [objective,setObjective] = useState("")
  const [sector,setSector] = useState("")
  const [range,setRange] = useState("")
  const [horizon,setHorizon] = useState("")
  const [detail,setDetail] = useState("")
  const [consent,setConsent] = useState(false)
  const [returned,setReturned] = useState(false)
  useEffect(() => {
    // Only acknowledge a return from an initiated native submission in this browser.
    try {
      if (new URLSearchParams(location.search).get("received") === "1" && sessionStorage.getItem("mai-institutional-submission") === "1") {
        sessionStorage.removeItem("mai-institutional-submission")
        setReturned(true)
      }
    } catch { /* No storage dependency for native submission. */ }
  }, [])
  const description = [
    "[MAI-INSTITUTIONAL-WEB] | Segment: Institutional Investment",
    "Source: marquescr.com/institutional-inquiry",
    "Language: "+locale,
    "Profile: "+profile,
    "Objective: "+objective,
    sector && "Sector: "+sector,
    range.trim() && "Indicative capital / investment range: "+range.trim(),
    horizon && "Horizon: "+horizon,
    "Inquiry: "+detail.trim(),
    consent && "Privacy consent: affirmative (institutional-v1; https://marquescr.com/privacy)",
  ].filter(Boolean).join("\n")
  const mandatoryFields = [
    {name:"Company",label:c.company},{name:"Last Name",label:c.lastName},{name:"Email",label:c.email},{name:"Description",label:c.detail}
  ]
  const zohoConfig = {formId,actiononsubmit:0,msgs:{validEmail:c.required,cannotEmpty:c.required,fileUpload:c.required,cannotNone:c.required},mndFields:mandatoryFields,isReCaptchaEnabled:false,isNumberFieldUsed:false,isCheckboxPresent:false,isPrivacyTool:true,isInvFieldUsed:true,isDateFieldUsed:false,type:0,bindCaptchaFocusListener:false,isCookieConsentFlowEnabled:false,isCaptcha:false,isfileUp:false,isWebformsActionEnabled:true,htmlFormName:formName,picklistPresent:false,isZLiveDeskTracking:false}
  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (!event.currentTarget.reportValidity() || !consent || !profile || !objective || !detail.trim()) { event.preventDefault(); return }
    const data = new FormData(event.currentTarget)
    if (String(data.get("aG9uZXlwb3Q")??"").trim()) { event.preventDefault(); return }
    try { sessionStorage.setItem("mai-institutional-submission","1") } catch { /* no storage dependency */ }
  }

  return <div className={s.formPanel} id="crmWebToEntityForm">
    <h2>{c.formTitle}</h2><p className={s.formIntro}>{c.formIntro}</p>
    {returned && <div className={s.confirmation} role="status"><strong>{c.sent}</strong><p>{c.sentBody}</p></div>}
    <form id={"webform"+formId} name={formName} action={zohoAction} method="POST" acceptCharset="UTF-8" data-wf-submit={"checkMandatory"+formId} className={s.form} onSubmit={submit}>
      <input type="hidden" name="xnQsjsdp" value={publicForm.xnQsjsdp}/>
      <input type="hidden" name="zc_gad" id="zc_gad" value=""/>
      <input type="hidden" name="xmIwtLD" value={publicForm.xmIwtLD}/>
      <input type="hidden" name="actionType" value={publicForm.actionType}/>
      <input type="hidden" name="returnURL" value={"https://marquescr.com"+localePath("/institutional-inquiry?received=1",locale)}/>
      <input type="hidden" id="Description" name="Description" value={description}/>
      <div className={s.fields}>
        <label>{c.firstName} *<input type="text" id="First_Name" name="First Name" autoComplete="given-name" maxLength={40} required/></label>
        <label>{c.lastName} *<input type="text" id="Last_Name" name="Last Name" autoComplete="family-name" maxLength={80} required/></label>
        <label className={s.wide}>{c.company} *<input type="text" id="Company" name="Company" autoComplete="organization" maxLength={200} required/></label>
        <label>{c.role}<input type="text" id="Designation" name="Designation" autoComplete="organization-title" maxLength={100}/></label>
        <label>{c.email} *<input type="email" id="Email" name="Email" autoComplete="email" maxLength={100} required/></label>
        <label className={s.wide}>{c.profile} *<select value={profile} onChange={e=>setProfile(e.target.value)} required><option value="">{c.select}</option>{profileValues.map((v,i)=><option key={v} value={v}>{c.profiles[i]}</option>)}</select></label>
        <label className={s.wide}>{c.objective} *<select value={objective} onChange={e=>setObjective(e.target.value)} required><option value="">{c.select}</option>{objectiveValues.map((v,i)=><option key={v} value={v}>{c.objectives[i]}</option>)}</select></label>
        <label>{c.sector}<select value={sector} onChange={e=>setSector(e.target.value)}><option value="">{c.optional}</option>{sectorValues.map((v,i)=><option key={v} value={v}>{c.sectors[i]}</option>)}</select></label>
        <label>{c.horizon}<select value={horizon} onChange={e=>setHorizon(e.target.value)}><option value="">{c.optional}</option>{horizonValues.map((v,i)=><option key={v} value={v}>{c.horizons[i]}</option>)}</select></label>
        <label className={s.wide}>{c.range}<input type="text" value={range} onChange={e=>setRange(e.target.value)} maxLength={100} placeholder={c.rangeHint}/></label>
        <label className={s.wide}>{c.detail} *<textarea value={detail} onChange={e=>setDetail(e.target.value)} maxLength={1800} rows={4} required aria-describedby="inquiry-sensitive"/></label>
      </div>
      <div hidden aria-hidden="true"><input type="text" name="aG9uZXlwb3Q" tabIndex={-1} autoComplete="off"/></div>
      <p id="inquiry-sensitive" className={s.note}>{c.noSensitive}</p>
      <label className={s.consent}>
        <input id={"privacyTool"+formId} type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} required autoComplete="off" data-wf-click={"disableErr"+formId} aria-errormessage={"privacyErr"+formId}/>
        <span>{c.consentPrefix} <Link href="/privacy" target="_blank" rel="noopener noreferrer">{c.privacy}</Link> {c.consentSuffix} *</span>
      </label>
      <p id={"privacyErr"+formId} className={s.providerError} aria-live="polite">{c.required}</p>
      <button id="formsubmit" type="submit" className={s.submit+" formsubmit zcwf_button"}>{c.submit}<ArrowUpRight size={18} aria-hidden="true"/></button>
      <span id={"wfConfig"+formId} className="wfaWebformConfigAnchor" data-wf-config={JSON.stringify(zohoConfig)} data-ajax-replace-pending="true"/>
    </form>
    <Script id="zoho-institutional-webform-runtime" src="https://crm.zoho.com/crm/javascript/webform-runtime.js" strategy="afterInteractive"/>
  </div>
}
