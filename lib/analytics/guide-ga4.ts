import type { Locale } from "@/lib/i18n/config"

const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? ""
export const guideAnalyticsEnabled = /^G-[A-Z0-9]+$/.test(id)
export const guideAnalyticsPreferenceKey = "marques-guide-analytics-v1"

type GuideEvent = "residence_guide_download" | "residence_guide_read"
type GoogleTag = (...args: unknown[]) => void
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: GoogleTag }

export function trackResidenceGuide(event: GuideEvent, language: Locale) {
  if (!guideAnalyticsEnabled || !["marquescr.com", "www.marquescr.com"].includes(window.location.hostname)) return

  try {
    if (window.localStorage.getItem(guideAnalyticsPreferenceKey) !== "allow") return
    const analyticsWindow: AnalyticsWindow = window
    if (!analyticsWindow.gtag) {
      const queue = analyticsWindow.dataLayer ??= []
      analyticsWindow.gtag = function () { queue.push(arguments) }
      analyticsWindow.gtag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      })
      analyticsWindow.gtag("js", new Date())
      analyticsWindow.gtag("config", id, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      })

      const script = document.createElement("script")
      script.id = "marques-guide-ga4-loader"
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id
      script.async = true
      document.head.appendChild(script)
    }

    analyticsWindow.gtag("event", event, {
      send_to: id,
      guide_language: language,
      page_location: window.location.origin + window.location.pathname,
      page_referrer: "",
    })
  } catch {
    // Opening or downloading the guide must work when analytics is unavailable.
  }
}
