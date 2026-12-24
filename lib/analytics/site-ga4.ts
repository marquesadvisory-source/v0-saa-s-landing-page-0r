import type { Locale } from "@/lib/i18n/config"
import type { SocialPlatform } from "@/lib/social-profiles"

const id = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? ""
export const siteAnalyticsEnabled = /^G-[A-Z0-9]+$/.test(id)
export const siteAnalyticsPreferenceKey = "marques-site-analytics-v2"
export const siteAnalyticsLoaderId = "marques-site-ga4-loader"

const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_id"] as const
type EventName = "page_view" | "residence_guide_download" | "residence_guide_read" | "enquiry_open" | "contact_link_click" | "generate_lead" | "social_profile_click"
type GoogleTag = (...args: unknown[]) => void
type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: GoogleTag }
type EventParameters = {
  social_platform?: SocialPlatform
  guide_language?: Locale
  contact_method?: "whatsapp" | "email" | "phone"
  enquiry_type?: "general" | "callback" | "real-estate" | "partner"
}

let lastTrackedPage = ""

function pageLocation() {
  const location = new URL(window.location.origin + window.location.pathname)
  const current = new URLSearchParams(window.location.search)
  for (const key of campaignKeys) {
    const value = current.get(key)
    if (value && /^[A-Za-z0-9_-]{1,80}$/.test(value)) location.searchParams.set(key, value)
  }
  return location.href
}

function referrerOrigin() {
  if (!document.referrer) return ""
  const referrer = new URL(document.referrer)
  return referrer.protocol === "https:" || referrer.protocol === "http:" ? referrer.origin : ""
}

export function trackSiteEvent(event: EventName, parameters: EventParameters = {}) {
  if (!siteAnalyticsEnabled || !["marquescr.com", "www.marquescr.com"].includes(window.location.hostname)) return

  try {
    if (window.localStorage.getItem(siteAnalyticsPreferenceKey) !== "allow") return
    const page = pageLocation()
    if (event === "page_view" && page === lastTrackedPage) return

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
        page_location: page,
        page_referrer: referrerOrigin(),
      })

      const script = document.createElement("script")
      script.id = siteAnalyticsLoaderId
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id
      script.async = true
      document.head.appendChild(script)
    }

    analyticsWindow.gtag("event", event, {
      ...parameters,
      send_to: id,
      page_location: page,
      page_referrer: referrerOrigin(),
    })
    if (event === "page_view") lastTrackedPage = page
  } catch {
    // Analytics must never block a visit, contact link or form submission.
  }
}
