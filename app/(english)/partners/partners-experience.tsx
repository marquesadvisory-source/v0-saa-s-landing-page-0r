"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { LocaleLink as Link } from "@/components/locale-link"
import { track } from "@vercel/analytics"
import { trackSiteEvent } from "@/lib/analytics/site-ga4"
import { T, useLanguage } from "@/components/language-provider"
import { ResidencyFooter } from "@/components/residency-editorial"
import { partnersCopy } from "./partners-copy"
import styles from "./partners.module.css"

const enquiryOptions = [
  "I have a client interested in Costa Rica residence",
  "I am interested in introducing clients to Marqués",
  "I represent a firm seeking a strategic partnership",
  "I have a specific question",
]

export function PartnersExperience() {
  const { locale, t } = useLanguage()
  const text = (key: string) => locale === "en" ? key : partnersCopy[key]?.[locale === "es" ? 0 : locale === "fr" ? 1 : 2] ?? t(key)
  const [enquiryType, setEnquiryType] = useState("")
  const [submissionState, setSubmissionState] = useState<"idle" | "sending" | "success" | "error">("idle")
  const submitting = useRef(false)
  const started = useRef(false)

  useEffect(() => {
    try { track("partners_page_view", { locale }) } catch { /* Analytics must not block partner contact. */ }
  }, [locale])

  const trackClick = (name: string) => {
    try { track(name, { locale }) } catch { /* Analytics must not block partner contact. */ }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (submitting.current) return
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const field = (name: string) => String(data.get(name) ?? "").trim()
    submitting.current = true
    setSubmissionState("sending")
    try {
      const response = await fetch("/api/partner-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          enquiryType: field("enquiryType"),
          question: field("question"),
          salutation: field("salutation"),
          firstName: field("firstName"),
          lastName: field("lastName"),
          phone: field("phone"),
          email: field("email"),
          companyName: field("companyName"),
          companyLocation: field("companyLocation"),
          companyPosition: field("companyPosition"),
          privacyConsent: data.get("privacyConsent") === "on",
          website: field("website"),
        }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || !result || result.ok !== true) throw new Error("Partner enquiry submission failed")
      if (result.ignored !== true) {
        trackClick("partner_enquiry_submitted")
        trackSiteEvent("generate_lead", { enquiry_type: "partner" })
      }
      setSubmissionState("success")
    } catch {
      setSubmissionState("error")
    } finally {
      submitting.current = false
    }
  }

  return <>
    <section className={styles.partnerSection} aria-labelledby="partners-title">
      <div className={styles.container}>
        <div className={styles.partnerGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><T>MARQUÉS PARTNER NETWORK</T></p>
            <h1 id="partners-title">{text("Your Costa Rica residency partner.")}</h1>
            <p className={styles.heroLead}>{text("Marqués manages the residency-by-investment process for your international clients, coordinating each step with qualified local professionals.")}</p>
            <a className={styles.mobileAction} href="#partner-intake"><T>Request a Partner Conversation</T><span aria-hidden="true">↓</span></a>

            <div id="introducers" className={styles.audience}>
              <p className={styles.sectionLabel}>{text("WHO WE WORK WITH")}</p>
              <ul>
                {["Real estate brokers and developers", "Global mobility and private wealth firms", "Advisers and qualified introducers"].map(item => <li key={item}>{text(item)}</li>)}
              </ul>
            </div>
            <div className={styles.benefits} id="strategic-partnerships">
              <div>
                <h2>{text("Complement your relationship with the client.")}</h2>
                <p>{text("We provide local residency coordination while you continue serving your clients.")}</p>
              </div>
              <div>
                <h2>{text("Build a mutually beneficial relationship.")}</h2>
                <p>{text("Eligible referral arrangements may include compensation, subject to agreement and applicable requirements.")}</p>
              </div>
            </div>
          </div>

          <div id="partner-intake" className={styles.intake} aria-labelledby="partner-intake-title">
            <div className={styles.intakeIntro}>
              <p className={styles.eyebrow}><T>PARTNER ENQUIRY</T></p>
              <h2 id="partner-intake-title">{text("Start with a conversation.")}</h2>
              <p>{text("Tell us how you would like to work with Marqués. No formal commitment is required.")}</p>
            </div>
            <form className={styles.form} onSubmit={handleSubmit} onFocusCapture={() => {
              if (!started.current) {
                started.current = true
                trackClick("partner_enquiry_started")
              }
            }}>
              <div className={styles.fields}>
                <label className={styles.wide}>{text("Your interest")} *<select name="enquiryType" value={enquiryType} onChange={event => setEnquiryType(event.target.value)} required>
                  <option value=""><T>Select one</T></option>
                  {enquiryOptions.map(option => <option key={option} value={option}>{text(option)}</option>)}
                </select></label>
                <label><T>First Name</T> *<input name="firstName" autoComplete="given-name" required maxLength={100} /></label>
                <label><T>Last Name</T> *<input name="lastName" autoComplete="family-name" required maxLength={100} /></label>
                <label className={styles.wide}>{text("Professional email")} *<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
                <label>{text("Firm or organization (optional)")}<input name="companyName" autoComplete="organization" maxLength={160} /></label>
                <label>{text("Telephone / WhatsApp (optional)")}<input type="tel" name="phone" autoComplete="tel" maxLength={60} /></label>
                <label className={styles.wide}>
                  <span>{enquiryType === "I have a specific question" ? <><T>Your question</T> *</> : text("Additional details (optional)")}</span>
                  <textarea name="question" maxLength={5000} rows={3} required={enquiryType === "I have a specific question"} />
                </label>
              </div>
              <p className={styles.formHint}>{text("Please do not include your clients’ confidential information at this stage.")}</p>

              <div className={styles.honeypot} aria-hidden="true">
                <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <label className={styles.consent}>
                <input type="checkbox" name="privacyConsent" required />
                <span><T>I have read the</T> <Link href="/privacy" target="_blank" rel="noopener noreferrer"><T>Privacy Policy</T></Link> <T>and authorize Marqués Advisory & Investments to use this information to respond to my enquiry.</T> *</span>
              </label>
              <p className={styles.formHint}>{text("Required fields are marked *.")}</p>
              <button className={styles.submit} type="submit" disabled={submissionState === "sending" || submissionState === "success"} aria-busy={submissionState === "sending"}>
                <T>Request a Partner Conversation</T><span aria-hidden="true">↗</span>
              </button>
              {submissionState !== "idle" && <p className={styles.formStatus} role="status" aria-live="polite" aria-atomic="true">
                <T>{submissionState === "sending" ? "Sending…" : submissionState === "success" ? "Your enquiry has been sent to Marqués." : "Your enquiry could not be sent. Please try again."}</T>
              </p>}
            </form>
          </div>
        </div>
      </div>
    </section>
    <ResidencyFooter />
  </>
}
