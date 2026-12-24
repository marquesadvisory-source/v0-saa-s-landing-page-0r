import { isSocialPlatform, type SocialPlatform } from "../social-profiles"

// Only the four verified network labels are stored; no form fields or user identifiers.
const preferenceKey = "marques-site-analytics-v2"
const referralKey = "marques-social-referral-v1"

export function readSocialSource(search: string): SocialPlatform | null {
  const params = new URLSearchParams(search)
  const source = params.get("utm_source")?.toLowerCase()
  return isSocialPlatform(source) ? source : null
}

export function getConsentedSocialReferral(): SocialPlatform | null {
  if (typeof window === "undefined") return null
  try {
    if (window.localStorage.getItem(preferenceKey) !== "allow") {
      window.sessionStorage.removeItem(referralKey)
      return null
    }
    const source = readSocialSource(window.location.search)
    if (source) {
      window.sessionStorage.setItem(referralKey, source)
      return source
    }
    // A new non-social campaign must not inherit an earlier social attribution.
    if (new URLSearchParams(window.location.search).has("utm_source")) {
      window.sessionStorage.removeItem(referralKey)
      return null
    }
    const previous = window.sessionStorage.getItem(referralKey)
    return isSocialPlatform(previous) ? previous : null
  } catch { return null }
}

// Preserve the originating section (not the submitted programme or a personal identifier).
export function getEnquiryContext(pathname: string): string {
  const section = pathname.replace(/^\/(?:es|fr|zh-hans)(?=\/|$)/, "").split("/")[1]
  if (section === "residency") return "residency"
  if (section === "real-estate") return "real_estate"
  if (section === "insights") return "insights"
  if (["investments", "investment-framework", "projects", "capital-partners", "institutional-inquiry"].includes(section)) return "investments"
  if (section === "partners") return "partners"
  return "general"
}

// Zoho Forms documents referrername for basic referral tracking on public permalink embeds.
// No tracking is added without consent, and a form opening is not a completed submission.
export function withSocialReferral(publicUrl: string, source: SocialPlatform | null, pathname = "/"): string {
  if (!isSocialPlatform(source)) return publicUrl
  const url = new URL(publicUrl)
  if (url.origin !== "https://forms.zohopublic.com") return publicUrl
  url.searchParams.set("referrername", `${source}_${getEnquiryContext(pathname)}`)
  return url.toString()
}
