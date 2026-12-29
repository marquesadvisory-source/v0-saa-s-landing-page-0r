import type { Locale } from "@/lib/translations"

export const investmentsCopy: Record<Locale, {
  eyebrow: string
  title: string
  intro: string
  universeEyebrow: string
  universeTitle: string
  universeIntro: string
  themes: { title: string; body: string }[]
  pathwaysEyebrow: string
  pathwaysTitle: string
  pathways: { title: string; body: string; link: string; href: string }[]
  inquiry: string
  inquiryLink: string
}> = {
  en: {
    eyebrow: "INVESTMENT PLATFORM",
    title: "Strategic Real Assets in Costa Rica",
    intro: "Explore the sectors we evaluate for private and institutional investment mandates in Costa Rica. The universe describes areas of interest, not a portfolio under management or an offer to invest.",
    universeEyebrow: "INVESTMENT UNIVERSE",
    universeTitle: "Sectors we evaluate.",
    universeIntro: "We distinguish asset type from development stage, operating income and the proposed capital structure.",
    themes: [
      { title: "Industrial & Logistics", body: "Warehouses, logistics facilities and industrial parks." },
      { title: "Strategic Real Estate", body: "Residential, mixed-use and commercial property." },
      { title: "Hospitality", body: "Hospitality assets and development concepts." },
      { title: "Income-Producing Real Assets", body: "Operating businesses and selected income-producing infrastructure, including energy where relevant." },
    ],
    pathwaysEyebrow: "FURTHER CONTEXT",
    pathwaysTitle: "From sector interest to opportunity review.",
    pathways: [
      { title: "Residence by Investment", body: "Understand how a qualifying investment may relate to Costa Rica Investor Residency, including the separate role of real estate and residence review.", link: "Explore residency and qualifying investment", href: "/residency/real-estate" },
      { title: "Investment Framework", body: "Explore the approach Marqués uses to evaluate and structure investment opportunities.", link: "Explore the framework", href: "/investment-framework" },
      { title: "Selected Opportunities", body: "Explore selected real-asset opportunities and their project context.", link: "Explore selected opportunities", href: "/projects" },
      { title: "Capital Partners", body: "Learn how capital relationships and organizations may engage with the platform.", link: "Explore capital partnerships", href: "/capital-partners" },
    ],
    inquiry: "For a private discussion about an investment objective or potential institutional alignment, begin an inquiry.",
    inquiryLink: "Institutional Inquiry",
  },
  es: {
    eyebrow: "PLATAFORMA DE INVERSIÓN",
    title: "Activos reales estratégicos en Costa Rica",
    intro: "Explore los sectores que evaluamos para mandatos de inversión privada e institucional en Costa Rica. El universo describe áreas de interés, no una cartera bajo administración ni una oferta de inversión.",
    universeEyebrow: "UNIVERSO DE INVERSIÓN",
    universeTitle: "Sectores que evaluamos.",
    universeIntro: "Distinguimos el tipo de activo de su etapa de desarrollo, sus ingresos operativos y la estructura de capital propuesta.",
    themes: [
      { title: "Industrial y logística", body: "Bodegas, centros logísticos y parques industriales." },
      { title: "Inmuebles estratégicos", body: "Propiedades residenciales, de uso mixto y comerciales." },
      { title: "Hotelería", body: "Activos hoteleros y conceptos de desarrollo." },
      { title: "Activos reales generadores de ingresos", body: "Empresas operativas e infraestructura generadora de ingresos seleccionada, incluida energía cuando corresponda." },
    ],
    pathwaysEyebrow: "MÁS CONTEXTO",
    pathwaysTitle: "Del interés sectorial a la evaluación de oportunidades.",
    pathways: [
      { title: "Residencia por inversión", body: "Comprenda cómo una inversión que califique puede relacionarse con la residencia para inversionistas en Costa Rica y el papel separado de la revisión inmobiliaria y migratoria.", link: "Explore residencia e inversión que califica", href: "/residency/real-estate" },
      { title: "Marco de Inversión", body: "Explore el enfoque que Marqués utiliza para evaluar y estructurar oportunidades de inversión.", link: "Explore el marco", href: "/investment-framework" },
      { title: "Oportunidades seleccionadas", body: "Explore oportunidades seleccionadas en activos reales y el contexto de cada proyecto.", link: "Explore las oportunidades", href: "/projects" },
      { title: "Socios de capital", body: "Conozca cómo las relaciones de capital y las organizaciones pueden vincularse con la plataforma.", link: "Explore las alianzas de capital", href: "/capital-partners" },
    ],
    inquiry: "Para conversar de forma privada sobre un objetivo de inversión o una posible afinidad institucional, inicie una consulta.",
    inquiryLink: "Consulta institucional",
  },
  fr: {
    eyebrow: "PLATEFORME D’INVESTISSEMENT",
    title: "Actifs réels stratégiques au Costa Rica",
    intro: "Découvrez les secteurs que nous évaluons pour les mandats d’investissement privé et institutionnel au Costa Rica. Cet univers présente des domaines d’intérêt, non un portefeuille sous gestion ni une offre d’investissement.",
    universeEyebrow: "UNIVERS D’INVESTISSEMENT",
    universeTitle: "Les secteurs que nous évaluons.",
    universeIntro: "Nous distinguons le type d’actif de son stade de développement, de ses revenus d’exploitation et de la structure de capital envisagée.",
    themes: [
      { title: "Industrie et logistique", body: "Entrepôts, installations logistiques et parcs industriels." },
      { title: "Immobilier stratégique", body: "Biens résidentiels, mixtes et commerciaux." },
      { title: "Hôtellerie", body: "Actifs hôteliers et concepts de développement." },
      { title: "Actifs réels générateurs de revenus", body: "Entreprises opérationnelles et infrastructures génératrices de revenus sélectionnées, dont l’énergie le cas échéant." },
    ],
    pathwaysEyebrow: "POUR ALLER PLUS LOIN",
    pathwaysTitle: "De l’intérêt sectoriel à l’analyse des opportunités.",
    pathways: [
      { title: "Résidence par investissement", body: "Comprenez comment un investissement admissible peut s’inscrire dans une stratégie de résidence pour investisseurs au Costa Rica, distincte de l’analyse immobilière.", link: "Découvrir résidence et investissement admissible", href: "/residency/real-estate" },
      { title: "Cadre d’investissement", body: "Découvrir l’approche de Marqués pour évaluer et structurer les opportunités d’investissement.", link: "Découvrir le cadre", href: "/investment-framework" },
      { title: "Opportunités sélectionnées", body: "Découvrir des opportunités sélectionnées en actifs réels et le contexte des projets.", link: "Découvrir les opportunités", href: "/projects" },
      { title: "Partenaires en capital", body: "Découvrir comment les relations de capital et les organisations peuvent s’engager avec la plateforme.", link: "Découvrir les partenariats", href: "/capital-partners" },
    ],
    inquiry: "Pour un échange privé sur un objectif d’investissement ou un possible alignement institutionnel, commencez une demande.",
    inquiryLink: "Demande institutionnelle",
  },
  "zh-cn": {
    eyebrow: "投资平台",
    title: "哥斯达黎加战略性实物资产",
    intro: "了解我们为哥斯达黎加私人及机构投资委托评估的行业。该范围仅说明关注领域，并非在管投资组合或投资要约。",
    universeEyebrow: "投资领域",
    universeTitle: "我们评估的行业。",
    universeIntro: "我们区分资产类别、开发阶段、运营收入和拟议资本结构。",
    themes: [
      { title: "工业与物流", body: "仓库、物流设施及工业园区。" },
      { title: "战略性房地产", body: "住宅、综合用途及商业物业。" },
      { title: "酒店与接待业", body: "酒店资产及开发概念。" },
      { title: "收益型实物资产", body: "运营企业及精选收益型基础设施，包括适用情况下的能源。" },
    ],
    pathwaysEyebrow: "延伸了解",
    pathwaysTitle: "从行业兴趣到机会审查。",
    pathways: [
      { title: "投资居留", body: "了解符合条件的投资如何可能与哥斯达黎加投资者居留相关，以及房地产审查与居留审查各自的作用。", link: "了解居留与合格投资", href: "/residency/real-estate" },
      { title: "投资框架", body: "了解 Marqués 评估和构建投资机会所采用的方法。", link: "探索投资框架", href: "/investment-framework" },
      { title: "精选机会", body: "查看精选实物资产机会及其项目背景。", link: "查看精选机会", href: "/projects" },
      { title: "资本合作伙伴", body: "了解资本关系与机构如何与平台开展合作。", link: "了解资本合作", href: "/capital-partners" },
    ],
    inquiry: "如需私下讨论投资目标或潜在机构合作契合度，请提交咨询。",
    inquiryLink: "机构咨询",
  },
}
