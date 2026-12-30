import type { Metadata } from "next"
import { localeDefinitions, localePath, type Locale } from "@/lib/i18n/config"
import { absoluteUrl } from "@/lib/seo"
import { pageSeo } from "@/lib/page-seo"
import { insightsCopy, insightsImage, insightsPath, secondBasePath } from "@/lib/insights-copy"
import { siteConfig } from "@/lib/site"
import type { Opportunity } from "@/lib/opportunities/types"
import { propertyDescriptionForLocale } from "@/lib/opportunities/translation"

type LocalizedSeoEntry = {
  title: Record<Locale, string>
  description: Record<Locale, string>
  image?: string
}

export const localizedRoutes = [
  "/", "/about", "/who-we-serve", "/what-we-do", "/services", "/contact",
  "/partners", "/residency", "/residency/about-costa-rica", "/residency/real-estate",
  "/real-estate", "/real-estate/hacienda-pinilla", "/investments", "/investment-framework", "/projects",
  "/projects/plaza-los-mangos", "/projects/decima-avenida", "/capital-partners",
  "/institutional-inquiry", insightsPath, secondBasePath,
] as const

export const internationalSeo: Record<string, LocalizedSeoEntry> = {
  "/": {
    title: {
      en: "Marqués Advisory & Investments | Costa Rica",
      es: "Marqués Advisory & Investments | Costa Rica",
      fr: "Marqués Advisory & Investments | Costa Rica",
      "zh-cn": "Marqués Advisory & Investments｜哥斯达黎加",
    },
    description: {
      en: pageSeo["/"].description,
      es: "Residencia por inversión y asesoría a clientes privados en Costa Rica, además de evaluación y estructuración de activos reales para capital privado e institucional.",
      fr: "Résidence par investissement et conseil privé au Costa Rica, évaluation et structuration d’actifs réels pour les capitaux privés et institutionnels.",
      "zh-cn": "哥斯达黎加投资居留与私人客户咨询，以及面向私人及机构资本的实物资产投资评估和架构设计。",
    },
    image: "/images/editorial/home/private-advisory-lounge-1672.webp",
  },
  "/about": {
    title: {
      en: "About Marqués | Costa Rica Advisory Firm",
      es: "Acerca de Marqués | Firma de asesoría en Costa Rica",
      fr: "À propos de Marqués | Cabinet de conseil au Costa Rica",
      "zh-cn": "关于 Marqués｜哥斯达黎加咨询机构",
    },
    description: {
      en: "Meet the Costa Rica advisory firm connecting private client residency coordination with disciplined real asset investment advisory and structuring.",
      es: "Conozca la firma de asesoría en Costa Rica que integra la coordinación de residencia para clientes privados con la asesoría y estructuración de activos reales.",
      fr: "Découvrez le cabinet de conseil au Costa Rica qui associe coordination de résidence pour les clients privés et structuration d’investissements en actifs réels.",
      "zh-cn": "了解这家哥斯达黎加咨询机构，整合私人客户居留协调以及严谨的实物资产投资咨询与架构设计。",
    },
  },
  "/who-we-serve": {
    title: {
      en: "Private Clients & Investment Structuring | Marqués Costa Rica",
      es: "Clientes privados y estructuración | Marqués Costa Rica",
      fr: "Clients privés et structuration | Marqués Costa Rica",
      "zh-cn": "服务对象｜私人客户与哥斯达黎加投资架构设计｜Marqués",
    },
    description: {
      en: "Costa Rica residency by investment for high-net-worth families and global mobility firms, plus real asset origination, advisory and investment structuring.",
      es: "Residencia por inversión en Costa Rica para familias de alto patrimonio y firmas de movilidad global, además de originación y estructuración de activos reales.",
      fr: "Résidence par investissement au Costa Rica pour familles fortunées et cabinets de mobilité internationale, origination et structuration d’actifs réels.",
      "zh-cn": "为高净值家庭和全球流动咨询机构提供哥斯达黎加投资居留服务，并为私人及机构资本提供实物资产咨询、机会发掘与投资架构设计。",
    },
    image: "/costa-rica-forest.jpg",
  },
  "/what-we-do": {
    title: {
      en: "Capabilities | Marqués Advisory & Investments",
      es: "Capacidades | Marqués Advisory & Investments",
      fr: "Expertises | Marqués Advisory & Investments",
      "zh-cn": "专业能力｜Marqués Advisory & Investments",
    },
    description: {
      en: "Residence coordination, investment origination, real asset structuring and capital readiness for private clients and institutional mandates in Costa Rica.",
      es: "Coordinación de residencia, originación de inversiones, estructuración de activos reales y preparación para capital en Costa Rica.",
      fr: "Coordination de résidence, origination d’investissements, structuration d’actifs réels et préparation au capital au Costa Rica.",
      "zh-cn": "哥斯达黎加居留协调、投资机会发掘、实物资产架构设计及资本准备。",
    },
  },
  "/services": {
    title: {
      en: "Private Client Services in Costa Rica | Marqués",
      es: "Servicios para clientes privados en Costa Rica | Marqués",
      fr: "Services aux clients privés au Costa Rica | Marqués",
      "zh-cn": "哥斯达黎加私人客户服务｜Marqués",
    },
    description: {
      en: "Private client advisory in Costa Rica: residence pathways, property acquisition advisory, concierge and individually scoped professional coordination.",
      es: "Asesoría a clientes privados en Costa Rica: vías de residencia, adquisición inmobiliaria, concierge y coordinación profesional personalizada.",
      fr: "Conseil aux clients privés au Costa Rica : voies de résidence, acquisition immobilière, conciergerie et coordination professionnelle personnalisée.",
      "zh-cn": "哥斯达黎加私人客户咨询：居留途径、房地产购置、礼宾服务及个性化专业协调。",
    },
  },
  "/contact": {
    title: {
      en: "Contact Marqués | Costa Rica Private Advisory",
      es: "Contacto Marqués | Asesoría privada en Costa Rica",
      fr: "Contacter Marqués | Conseil privé au Costa Rica",
      "zh-cn": "联系 Marqués｜哥斯达黎加私人顾问服务",
    },
    description: {
      en: "Contact Marqués to discuss Costa Rica residency, real estate or investment objectives through a private enquiry or callback.",
      es: "Contacte a Marqués para conversar sobre residencia, bienes raíces u objetivos de inversión en Costa Rica mediante una consulta privada o una llamada.",
      fr: "Contactez Marqués pour discuter de résidence, d’immobilier ou d’objectifs d’investissement au Costa Rica lors d’un échange privé ou d’un rappel.",
      "zh-cn": "通过私人咨询或预约回电，与 Marqués 讨论哥斯达黎加居留、房地产或投资目标。",
    },
    image: "/costa-rica-coast.jpg",
  },
  "/partners": {
    title: {
      en: "Become a Partner | Marqués Advisory & Investments",
      es: "Conviértase en socio | Marqués Advisory & Investments",
      fr: "Devenir partenaire | Marqués Advisory & Investments",
      "zh-cn": "成为合作伙伴｜Marqués Advisory & Investments",
    },
    description: {
      en: "Partner with Marqués to coordinate Costa Rica residency by investment for international clients, through referral arrangements or strategic partnerships.",
      es: "Asóciese con Marqués para coordinar la residencia por inversión en Costa Rica de sus clientes internacionales, mediante referidos o alianzas estratégicas.",
      fr: "Collaborez avec Marqués pour coordonner la résidence par investissement au Costa Rica de vos clients internationaux, par apport ou partenariat stratégique.",
      "zh-cn": "与 Marqués 合作，为您的国际客户协调哥斯达黎加投资居留，可通过客户引荐或战略合作开展。",
    },
    image: "/images/private-client/service-support.webp",
  },
  "/residency": {
    title: {
      en: "Costa Rica Residency by Investment | Marqués",
      es: "Residencia por inversión en Costa Rica | Marqués",
      fr: "Résidence par investissement au Costa Rica | Marqués",
      "zh-cn": "哥斯达黎加投资居留｜Marqués",
    },
    description: {
      en: "Explore Costa Rica Investor Residency and other residence pathways with Marqués. Qualification remains subject to documentation and professional review.",
      es: "Explore la residencia para inversionistas y otras vías de residencia en Costa Rica con Marqués. La calificación está sujeta a documentación y revisión profesional.",
      fr: "Découvrez la résidence pour investisseurs et les autres voies de résidence au Costa Rica avec Marqués. La qualification reste soumise aux justificatifs et à un examen professionnel.",
      "zh-cn": "了解哥斯达黎加投资者居留及其他居留途径。资格仍须经过文件核验和专业审查。",
    },
    image: "/costa-rica-coast.jpg",
  },
  "/residency/about-costa-rica": {
    title: {
      en: "About Costa Rica | Residence & Real Assets",
      es: "Acerca de Costa Rica | Residencia y activos reales",
      fr: "À propos du Costa Rica | Résidence et actifs réels",
      "zh-cn": "了解哥斯达黎加｜居留与实物资产",
    },
    description: {
      en: "Explore Costa Rica’s setting, connectivity and real asset context for long-term residence planning and investment decisions with Marqués.",
      es: "Conozca el entorno, la conectividad y el contexto de activos reales de Costa Rica para planificar su residencia a largo plazo y decisiones de inversión.",
      fr: "Découvrez le cadre, la connectivité et le contexte des actifs réels du Costa Rica pour planifier une résidence à long terme et éclairer vos décisions d’investissement.",
      "zh-cn": "了解哥斯达黎加的环境、交通连接及实物资产背景，为长期居留规划和投资决策提供参考。",
    },
    image: "/costa-rica-forest.jpg",
  },
  "/residency/real-estate": {
    title: {
      en: "Costa Rica Investor Residency & Real Estate Investment",
      es: "Residencia para inversionistas y bienes raíces en Costa Rica",
      fr: "Résidence pour investisseurs et immobilier au Costa Rica",
      "zh-cn": "哥斯达黎加投资者居留与房地产投资",
    },
    description: {
      en: "Understand how qualifying real estate may relate to Costa Rica Investor Residency. Property ownership alone does not establish eligibility; requirements and documentation remain subject to review.",
      es: "Comprenda cómo los bienes raíces que califican pueden relacionarse con la residencia para inversionistas en Costa Rica. La propiedad por sí sola no determina la elegibilidad; los requisitos y documentos deben revisarse.",
      fr: "Comprenez le lien possible entre un investissement immobilier admissible et la résidence pour investisseurs au Costa Rica. La propriété seule ne confère pas l’admissibilité; les exigences et justificatifs restent à examiner.",
      "zh-cn": "了解符合条件的房地产投资可能如何与哥斯达黎加投资者居留相关。仅拥有房产并不代表符合资格；具体要求和文件仍须审查。",
    },
    image: "/architecture-interior.jpg",
  },
  "/real-estate": {
    title: {
      en: "Costa Rica Luxury Real Estate | Private Property Advisory",
      es: "Bienes raíces de lujo en Costa Rica | Asesoría inmobiliaria privada",
      fr: "Immobilier de luxe au Costa Rica | Conseil immobilier privé",
      "zh-cn": "哥斯达黎加豪华房地产｜私人房地产顾问服务",
    },
    description: {
      en: "Private real estate advisory for international buyers considering luxury homes, coastal properties and other high-value real estate opportunities across Costa Rica.",
      es: "Asesoría inmobiliaria privada para compradores internacionales que consideran residencias de lujo, propiedades costeras y otras oportunidades inmobiliarias de alto valor en Costa Rica.",
      fr: "Conseil immobilier privé destiné aux acheteurs internationaux qui envisagent des résidences de luxe, des propriétés côtières et d’autres opportunités immobilières de grande valeur au Costa Rica.",
      "zh-cn": "为考虑哥斯达黎加豪宅、海岸房产及其他高价值房地产机会的国际买家提供私人房地产顾问服务。",
    },
    image: "/images/private-client/service-real-estate.webp",
  },
  "/real-estate/hacienda-pinilla": {
    title: {
      en: "Hacienda Pinilla Luxury Real Estate & Homes | Marqués",
      es: "Hacienda Pinilla: casas y terrenos de lujo | Marqués",
      fr: "Hacienda Pinilla : villas et terrains de prestige | Marqués",
      "zh-cn": "Hacienda Pinilla 豪宅与住宅用地｜Marqués",
    },
    description: {
      en: "Explore Hacienda Pinilla homes and homesites in Guanacaste, including Casa Atardecer, Villa Encanto and Las Brisas. View galleries and enquire with Marqués.",
      es: "Explore casas y terrenos en Hacienda Pinilla, Guanacaste, como Casa Atardecer, Villa Encanto y Las Brisas. Vea las galerías y consulte a Marqués.",
      fr: "Découvrez les maisons et terrains de Hacienda Pinilla, à Guanacaste : Casa Atardecer, Villa Encanto et Las Brisas. Consultez les galeries et contactez Marqués.",
      "zh-cn": "浏览瓜纳卡斯特 Hacienda Pinilla 的住宅与地块，包括 Casa Atardecer、Villa Encanto 和 Las Brisas。查看实景照片并咨询 Marqués。",
    },
    image: "/images/real-estate/hacienda-pinilla/casa-ensueno.webp",
  },
  "/investments": {
    title: {
      en: "Costa Rica Investment Advisory & Real Asset Opportunities",
      es: "Asesoría de inversión y oportunidades en activos reales en Costa Rica",
      fr: "Conseil en investissement et opportunités en actifs réels au Costa Rica",
      "zh-cn": "哥斯达黎加投资咨询与实物资产机会",
    },
    description: {
      en: "Origination, evaluation and structuring of real assets in Costa Rica for investors, funds, developers and asset owners. Explore selected opportunities and local investment mandates.",
      es: "Originación, evaluación y estructuración de activos reales en Costa Rica para inversionistas, fondos, desarrolladores y propietarios. Explore oportunidades y mandatos locales.",
      fr: "Origination, évaluation et structuration d’actifs réels au Costa Rica pour investisseurs, fonds, promoteurs et propriétaires. Découvrez les opportunités et mandats locaux.",
      "zh-cn": "为投资者、基金、开发商及资产所有者发掘、评估和规划哥斯达黎加实物资产投资机会。探索精选机会及本地投资委托。",
    },
    image: "/images/marques-official.png",
  },
  "/investment-framework": {
    title: {
      en: "MARQUÉS | AXIS™ – Investment Framework",
      es: "MARQUÉS | AXIS™ – Marco de inversión",
      fr: "MARQUÉS | AXIS™ – Cadre d’investissement",
      "zh-cn": "MARQUÉS | AXIS™ – 投资框架",
    },
    description: {
      en: "MARQUÉS | AXIS™ combines investment thesis, risk review and financial planning and analysis (FP&A) to organize real asset investment decisions.",
      es: "MARQUÉS | AXIS™ integra tesis de inversión, riesgos y planificación y análisis financiero (FP&A) para organizar decisiones sobre activos reales.",
      fr: "MARQUÉS | AXIS™ associe thèse, analyse des risques et planification et analyse financières (FP&A) pour structurer les décisions en actifs réels.",
      "zh-cn": "MARQUÉS | AXIS™ 将投资逻辑、风险审查与财务规划和分析（FP&A）相结合，以组织实物资产投资决策。",
    },
  },
  "/projects": {
    title: {
      en: "Investment Opportunities | Marqués Advisory & Investments",
      es: "Oportunidades de inversión | Marqués Advisory & Investments",
      fr: "Opportunités d’investissement | Marqués Advisory & Investments",
      "zh-cn": "投资机会｜Marqués Advisory & Investments",
    },
    description: {
      en: "Explore selected real asset project profiles in Costa Rica, including Plaza Los Mangos and Décima Avenida, with location, development stage and Marqués’ role.",
      es: "Explore fichas de proyectos de activos reales en Costa Rica, incluidos Plaza Los Mangos y Décima Avenida, con ubicación, etapa de desarrollo y rol de Marqués.",
      fr: "Découvrez des projets d’actifs réels au Costa Rica, dont Plaza Los Mangos et Décima Avenida, avec leur emplacement, stade de développement et rôle de Marqués.",
      "zh-cn": "了解哥斯达黎加精选实物资产项目，包括 Plaza Los Mangos 和 Décima Avenida，以及其区位、开发阶段与 Marqués 的角色。",
    },
  },
  "/projects/plaza-los-mangos": {
    title: {
      en: "Plaza Los Mangos | Institutional Real Asset Opportunity",
      es: "Plaza Los Mangos | Oportunidad institucional en activos reales",
      fr: "Plaza Los Mangos | Opportunité institutionnelle en actifs réels",
      "zh-cn": "Plaza Los Mangos｜机构实物资产机会",
    },
    description: {
      en: "Plaza Los Mangos is a mixed-use real asset opportunity in Santa Cruz, Guanacaste, currently in predevelopment and institutional structuring.",
      es: "Plaza Los Mangos es una oportunidad de activo real de uso mixto en Santa Cruz, Guanacaste, actualmente en etapa de predesarrollo y estructuración institucional.",
      fr: "Plaza Los Mangos est une opportunité d’actif réel à usage mixte située à Santa Cruz, Guanacaste, actuellement en phase de pré-développement et de structuration institutionnelle.",
      "zh-cn": "Plaza Los Mangos 是位于瓜纳卡斯特省 Santa Cruz 的混合用途实物资产机会，目前处于前期开发和机构架构设计阶段。",
    },
  },
  "/projects/decima-avenida": {
    title: {
      en: "Décima Avenida | Institutional Real Asset Opportunity",
      es: "Décima Avenida | Oportunidad institucional en activos reales",
      fr: "Décima Avenida | Opportunité institutionnelle en actifs réels",
      "zh-cn": "Décima Avenida｜机构实物资产机会",
    },
    description: {
      en: "Décima Avenida is a preliminary mixed-use real asset opportunity in El Roble, Alajuela, under evaluation and institutional review.",
      es: "Décima Avenida es una oportunidad preliminar de activo real de uso mixto en El Roble, Alajuela, actualmente en evaluación y revisión institucional.",
      fr: "Décima Avenida est une opportunité préliminaire d’actif réel à usage mixte située à El Roble, Alajuela, en cours d’évaluation et d’examen institutionnel.",
      "zh-cn": "Décima Avenida 是位于 Alajuela 省 El Roble 的初步混合用途实物资产机会，目前正在评估和机构审查中。",
    },
  },
  "/capital-partners": {
    title: {
      en: pageSeo["/capital-partners"].title,
      es: "Socios de capital en Costa Rica | Marqués",
      fr: "Partenaires en capital au Costa Rica | Marqués",
      "zh-cn": "哥斯达黎加资本合作伙伴｜Marqués",
    },
    description: {
      en: pageSeo["/capital-partners"].description,
      es: "Explore mandatos de originación local, evaluación y estructuración de inversiones para family offices y capital institucional en Costa Rica.",
      fr: "Découvrez les mandats d’origination locale, d’évaluation et de structuration pour les family offices et capitaux institutionnels au Costa Rica.",
      "zh-cn": "了解为家族办公室和机构资本提供的哥斯达黎加本地机会发掘、投资评估及架构设计委托。",
    },
  },
  "/institutional-inquiry": {
    title: {
      en: "Institutional Investment Inquiry | Marqués Advisory & Investments",
      es: "Consulta institucional de inversiones | Marqués Advisory & Investments",
      fr: "Demande institutionnelle d’investissement | Marqués Advisory & Investments",
      "zh-cn": "机构投资咨询｜Marqués Advisory & Investments",
    },
    description: {
      en: "Discuss your Costa Rica investment mandate, development project or real asset objective privately with Marqués Advisory & Investments.",
      es: "Converse en privado con Marqués sobre su mandato de inversión, proyecto de desarrollo u objetivo en activos reales en Costa Rica.",
      fr: "Échangez en privé avec Marqués sur votre mandat d’investissement, projet de développement ou objectif en actifs réels au Costa Rica.",
      "zh-cn": "与 Marqués 私下讨论您在哥斯达黎加的投资委托、开发项目或实物资产目标。",
    },
  },
}

export function localizedUrl(path: string, locale: Locale): string {
  return absoluteUrl(localePath(path, locale))
}

export function hasCompletePropertyTranslation(asset: Opportunity): boolean {
  return (["es", "fr", "zh-cn"] as const).every(locale => Boolean(
    asset.localized?.name?.[locale] &&
    asset.localized?.shortDescription?.[locale] &&
    (asset.localized?.longDescription?.[locale] || !asset.longDescription),
  ))
}

const propertyTitleSuffix: Record<Locale, string> = {
  en: "Real Estate in Costa Rica",
  es: "Bienes raíces en Costa Rica",
  fr: "Immobilier au Costa Rica",
  "zh-cn": "哥斯达黎加房地产",
}

export function localizedPropertyTitle(name: string, locale: Locale): string {
  return `${name} | ${propertyTitleSuffix[locale]}`
}

export function localizedPropertyMetadata(asset: Opportunity, locale: Locale, path: string): Metadata {
  const name = asset.localized?.name?.[locale] ?? asset.name
  const description = propertyDescriptionForLocale(asset, locale)
  const title = localizedPropertyTitle(name, locale)
  const url = localizedUrl(path, locale)
  const languages = {
    en: localizedUrl(path, "en"),
    es: localizedUrl(path, "es"),
    fr: localizedUrl(path, "fr"),
    "zh-Hans": localizedUrl(path, "zh-cn"),
    "x-default": localizedUrl(path, "en"),
  }

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: localeDefinitions[locale].openGraph,
      type: "website",
      images: [asset.primaryImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [asset.primaryImage] },
  }
}

export function localizedMetadata(path: string, locale: Locale): Metadata {
  const entry = path === insightsPath || path === secondBasePath
    ? {
        title: Object.fromEntries(Object.entries(insightsCopy).map(([code, copy]) => [code, `${path === insightsPath ? copy.name : copy.title} | Marqués Advisory`])),
        description: Object.fromEntries(Object.entries(insightsCopy).map(([code, copy]) => [code, path === insightsPath ? copy.indexIntro : copy.intro])),
        image: insightsImage,
      }
    : internationalSeo[path]
  if (!entry) return { robots: { index: false, follow: false } }

  const url = localizedUrl(path, locale)
  const languages = Object.fromEntries(
    (["en", "es", "fr", "zh-cn"] as const).map(code => [
      code === "zh-cn" ? "zh-Hans" : code,
      localizedUrl(path, code),
    ]),
  )
  languages["x-default"] = absoluteUrl(path)
  const image = entry.image ?? siteConfig.ogImage
  const localeTag = localeDefinitions[locale].openGraph

  return {
    title: { absolute: entry.title[locale] },
    description: entry.description[locale],
    alternates: { canonical: url, languages },
    openGraph: {
      title: entry.title[locale],
      description: entry.description[locale],
      url,
      siteName: siteConfig.name,
      locale: localeTag,
      type: "website",
      images: [{ url: absoluteUrl(image), alt: entry.title[locale] }],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title[locale],
      description: entry.description[locale],
      images: [absoluteUrl(image)],
    },
  }
}
