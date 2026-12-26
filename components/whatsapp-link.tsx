"use client"

import { useEffect, useState, type AnchorHTMLAttributes, type SyntheticEvent } from "react"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import { getConsentedSocialReferral, getEnquiryContext } from "@/lib/analytics/social-referral"
import { siteConfig } from "@/lib/site"
import type { Locale } from "@/lib/i18n/config"

const general: Record<Locale, string> = {
  en: "Hello Marqués Advisory, I would like more information.",
  es: "Hola Marqués Advisory, me gustaría recibir más información.",
  fr: "Bonjour Marqués Advisory, je souhaiterais obtenir davantage d’informations.",
  "zh-cn": "您好，Marqués Advisory，我想了解更多信息。",
}
const partner: Record<Locale, string> = {
  en: "Hello Marqués Advisory, I would like to discuss your partner program.",
  es: "Hola Marqués Advisory, me gustaría conversar sobre su programa de partners.",
  fr: "Bonjour Marqués Advisory, je souhaiterais discuter de votre programme de partenariat.",
  "zh-cn": "您好，Marqués Advisory，我想了解您的合作伙伴计划。",
}
const markers = { facebook: "MAI-FB", instagram: "MAI-IG", linkedin: "MAI-LI", pinterest: "MAI-PIN" } as const

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick" | "onPointerDown" | "onFocus" | "onContextMenu" | "onAuxClick"> & { message?: string }

export function WhatsAppLink({ message, ...props }: Props) {
  const { locale } = useLanguage()
  const pathname = usePathname()
  const isPartner = getEnquiryContext(pathname || "/") === "partners"
  const text = message ?? (isPartner ? partner[locale] : general[locale])
  const [source, setSource] = useState<ReturnType<typeof getConsentedSocialReferral>>(null)
  const buildLink = (referral: ReturnType<typeof getConsentedSocialReferral>) =>
    siteConfig.whatsapp + "?text=" + encodeURIComponent(text + " [" + (isPartner ? "MAI-PARTNERS" : referral ? markers[referral] : "MAI-WEB") + "]")

  useEffect(() => {
    setSource(getConsentedSocialReferral())
  }, [pathname])

  // Re-read consent immediately before navigation or copying the URL, including
  // when preferences changed after hydration. No new tracking or storage.
  function refresh(event: SyntheticEvent<HTMLAnchorElement>) {
    const current = getConsentedSocialReferral()
    event.currentTarget.href = buildLink(current)
    setSource(current)
  }

  return <a {...props} href={buildLink(source)} onClick={refresh} onAuxClick={refresh}
    onPointerDown={refresh} onFocus={refresh} onContextMenu={refresh} />
}
