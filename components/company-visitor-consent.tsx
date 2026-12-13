"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"
import styles from "./company-visitor-consent.module.css"

const preferenceKey = "marques-company-visitor-preference-v1"
const copy = {
  en: {
    title: "Cookie preferences",
    description: "With your permission, Marqués uses Apollo to measure visits and identify visiting companies when possible.",
    decline: "Decline optional tracking",
    accept: "Allow company analytics",
    privacy: "Privacy policy",
  },
  es: {
    title: "Preferencias de cookies",
    description: "Con tu permiso, Marqués usa Apollo para medir las visitas e identificar a las empresas que visitan el sitio cuando es posible.",
    decline: "Rechazar la medición opcional",
    accept: "Permitir la medición de empresas",
    privacy: "Política de privacidad",
  },
  fr: {
    title: "Préférences de cookies",
    description: "Avec votre accord, Marqués utilise Apollo pour mesurer les visites et identifier les entreprises qui consultent le site, lorsque c’est possible.",
    decline: "Refuser la mesure facultative",
    accept: "Autoriser la mesure des visites d’entreprises",
    privacy: "Politique de confidentialité",
  },
  "zh-cn": {
    title: "Cookie 偏好设置",
    description: "经您同意，Marqués 使用 Apollo 统计访问情况，并在可能的情况下识别访问网站的企业。",
    decline: "拒绝可选统计",
    accept: "允许企业访问统计",
    privacy: "隐私政策",
  },
}

type Preference = "allow" | "decline" | null

export function CompanyVisitorConsent() {
  const { locale } = useLanguage()
  const labels = copy[locale]
  const [ready, setReady] = useState(false)
  const [preference, setPreference] = useState<Preference>(null)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    // Restrict the vendor script to the public production host.
    if (!["marquescr.com", "www.marquescr.com"].includes(window.location.hostname)) return

    function syncPreference() {
      let saved: string | null = null
      try {
        saved = window.localStorage.getItem(preferenceKey)
      } catch {
        // Browsers that block local storage can choose for the current page.
      }
      setPreference(saved === "allow" || saved === "decline" ? saved : null)
    }

    function onStorage(event: StorageEvent) {
      if (event.key !== preferenceKey && event.key !== null) return
      if (event.newValue !== "allow" && document.getElementById("apollo-company-loader")) {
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

  if (!ready) return null

  return <>
    <div className={styles.preferences}>
      <button type="button" onClick={() => setEditing(open => !open)} aria-expanded={editing || preference === null} aria-controls="company-visitor-consent">{labels.title}</button>
    </div>
    {(editing || preference === null) && <section id="company-visitor-consent" className={styles.banner} aria-labelledby="company-visitor-title">
      <h2 id="company-visitor-title">{labels.title}</h2>
      <p>{labels.description} <a href="/privacy">{labels.privacy}</a></p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose("decline")}>{labels.decline}</button>
        <button type="button" onClick={() => choose("allow")}>{labels.accept}</button>
      </div>
    </section>}
  </>
}
