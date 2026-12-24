"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { usePathname } from "next/navigation"
import { siteAnalyticsEnabled, siteAnalyticsLoaderId, siteAnalyticsPreferenceKey, trackSiteEvent } from "@/lib/analytics/site-ga4"
import { getConsentedSocialReferral } from "@/lib/analytics/social-referral"
import { isSocialPlatform } from "@/lib/social-profiles"
import styles from "./company-visitor-consent.module.css"

const preferenceKey = "marques-company-visitor-preference-v1"
const copy = {
  en: {
    title: "Cookie preferences",
    description: "With your permission, Marqués uses Apollo to measure visits and identify visiting companies when possible.",
    decline: "Decline optional tracking",
    accept: "Allow company analytics",
    privacy: "Privacy policy",
    analytics: "With your permission, Google Analytics measures how you found the site, the pages you visit and your interactions with the guide and contact options.",
    analyticsDecline: "Decline website analytics",
    analyticsAccept: "Allow website analytics",
  },
  es: {
    title: "Preferencias de cookies",
    description: "Con tu permiso, Marqués usa Apollo para medir las visitas e identificar a las empresas que visitan el sitio cuando es posible.",
    decline: "Rechazar la medición opcional",
    accept: "Permitir la medición de empresas",
    privacy: "Política de privacidad",
    analytics: "Con tu permiso, Google Analytics mide cómo llegaste al sitio, qué páginas visitas y cómo usas la guía y las opciones de contacto.",
    analyticsDecline: "Rechazar medición del sitio",
    analyticsAccept: "Permitir medición del sitio",
  },
  fr: {
    title: "Préférences de cookies",
    description: "Avec votre accord, Marqués utilise Apollo pour mesurer les visites et identifier les entreprises qui consultent le site, lorsque c’est possible.",
    decline: "Refuser la mesure facultative",
    accept: "Autoriser la mesure des visites d’entreprises",
    privacy: "Politique de confidentialité",
    analytics: "Avec votre accord, Google Analytics mesure comment vous avez trouvé le site, les pages consultées et vos interactions avec le guide et les options de contact.",
    analyticsDecline: "Refuser la mesure du site",
    analyticsAccept: "Autoriser la mesure du site",
  },
  "zh-cn": {
    title: "Cookie 偏好设置",
    description: "经您同意，Marqués 使用 Apollo 统计访问情况，并在可能的情况下识别访问网站的企业。",
    decline: "拒绝可选统计",
    accept: "允许企业访问统计",
    privacy: "隐私政策",
    analytics: "经您同意，Google Analytics 用于统计您如何找到本站、浏览的页面，以及您对指南和联系选项的使用。",
    analyticsDecline: "拒绝网站统计",
    analyticsAccept: "允许网站统计",
  },
}

type Preference = "allow" | "decline" | null

export function CompanyVisitorConsent() {
  const { locale } = useLanguage()
  const pathname = usePathname()
  const labels = copy[locale]
  const [ready, setReady] = useState(false)
  const [preference, setPreference] = useState<Preference>(null)
  const [analyticsPreference, setAnalyticsPreference] = useState<Preference>(null)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    // Restrict the vendor script to the public production host.
    if (!["marquescr.com", "www.marquescr.com"].includes(window.location.hostname)) return

    function syncPreference() {
      let saved: string | null = null
      let savedAnalytics: string | null = null
      try {
        saved = window.localStorage.getItem(preferenceKey)
        if (siteAnalyticsEnabled) savedAnalytics = window.localStorage.getItem(siteAnalyticsPreferenceKey)
      } catch {
        // Browsers that block local storage can choose for the current page.
      }
      setPreference(saved === "allow" || saved === "decline" ? saved : null)
      setAnalyticsPreference(savedAnalytics === "allow" || savedAnalytics === "decline" ? savedAnalytics : null)
    }

    function onStorage(event: StorageEvent) {
      if (event.key !== preferenceKey && event.key !== siteAnalyticsPreferenceKey && event.key !== null) return
      const loader = event.key === siteAnalyticsPreferenceKey ? siteAnalyticsLoaderId : "apollo-company-loader"
      const clearedWithAnalytics = event.key === null && document.getElementById(siteAnalyticsLoaderId)
      if (event.newValue !== "allow" && (document.getElementById(loader) || clearedWithAnalytics)) {
        window.location.reload()
        return
      }
      syncPreference()
    }

    syncPreference()
    setReady(true)
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  useEffect(() => {
    if (!ready || preference !== "allow" || document.getElementById("apollo-company-loader")) return
    const script = document.createElement("script")
    script.id = "apollo-company-loader"
    script.src = "/apollo-company.js"
    script.async = true
    document.head.appendChild(script)
  }, [ready, preference])

  useEffect(() => {
    if (ready) {
      getConsentedSocialReferral()
      if (analyticsPreference === "allow") trackSiteEvent("page_view")
    }
  }, [ready, analyticsPreference, pathname])

  useEffect(() => {
    if (!ready || analyticsPreference !== "allow") return

    function onContactClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return
      const link = event.target.closest("a[href]")
      const href = link?.getAttribute("href")
      if (!href) return
      const platform = link?.getAttribute("data-social-profile")
      if (isSocialPlatform(platform)) trackSiteEvent("social_profile_click", { social_platform: platform })
      if (href.startsWith("https://wa.me/")) trackSiteEvent("contact_link_click", { contact_method: "whatsapp" })
      else if (href.startsWith("mailto:")) trackSiteEvent("contact_link_click", { contact_method: "email" })
      else if (href.startsWith("tel:")) trackSiteEvent("contact_link_click", { contact_method: "phone" })
    }

    document.addEventListener("click", onContactClick, true)
    return () => document.removeEventListener("click", onContactClick, true)
  }, [ready, analyticsPreference])

  function choose(value: Exclude<Preference, null>) {
    try {
      window.localStorage.setItem(preferenceKey, value)
    } catch {
      // A stored permission is needed to reload safely after withdrawal.
      if (value === "decline" && preference === "allow") {
        window.location.reload()
        return
      }
    }

    setPreference(value)
    setEditing(false)
    if (value === "decline" && document.getElementById("apollo-company-loader")) window.location.reload()
  }

  function chooseAnalytics(value: Exclude<Preference, null>) {
    try {
      window.localStorage.setItem(siteAnalyticsPreferenceKey, value)
    } catch {
      // The site remains available when analytics preferences cannot be stored.
    }
    setAnalyticsPreference(value)
    setEditing(false)
    if (value === "decline" && document.getElementById(siteAnalyticsLoaderId)) window.location.reload()
  }

  if (!ready) return null
  const showBanner = editing || preference === null || (siteAnalyticsEnabled && analyticsPreference === null)

  return <>
    <div className={styles.preferences}>
      <button type="button" onClick={() => setEditing(open => !open)} aria-expanded={showBanner} aria-controls="company-visitor-consent">{labels.title}</button>
    </div>
    {showBanner && <section id="company-visitor-consent" className={styles.banner} aria-labelledby="company-visitor-title">
      <h2 id="company-visitor-title">{labels.title}</h2>
      {(editing || preference === null) && <>
        <p>{labels.description} <a href="/privacy">{labels.privacy}</a></p>
        <div className={styles.actions}>
          <button type="button" onClick={() => choose("decline")}>{labels.decline}</button>
          <button type="button" onClick={() => choose("allow")}>{labels.accept}</button>
        </div>
      </>}
      {siteAnalyticsEnabled && (editing || analyticsPreference === null) && <>
        <p>{labels.analytics} <a href="/privacy">{labels.privacy}</a></p>
        <div className={styles.actions}>
          <button type="button" onClick={() => chooseAnalytics("decline")}>{labels.analyticsDecline}</button>
          <button type="button" onClick={() => chooseAnalytics("allow")}>{labels.analyticsAccept}</button>
        </div>
      </>}
    </section>}
  </>
}
