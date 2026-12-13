import type { Locale } from "@/lib/i18n/config"

export const insightsPath = "/insights"
export const secondBasePath = "/insights/second-base-costa-rica"
export const insightsImage = "/images/optimized/architecture-interior-1400.webp"

export const insightsPinterestImage = "/images/optimized/second-base-pinterest.jpg"

type EditorialCopy = {
  name: string
  indexIntro: string
  title: string
  intro: string
  sections: readonly { title: string; body: string }[]
  property: string
  residence: string
  consultTitle: string
  service: string
  consult: string
  email: string
  whatsapp: string
}

export const insightsCopy: Record<Locale, EditorialCopy> = {
  en: {
    name: "Insights",
    indexIntro: "Private-client perspectives on residence, real estate and establishing a second base in Costa Rica.",
    title: "A second base in Costa Rica",
    intro: "What to decide before you buy property, invest or apply for residence in Costa Rica.",
    sections: [
      { title: "Decide how you would use it", body: "A seasonal home, a retirement base and a full relocation each carry different day-to-day needs. Start with how long you would stay, who would come with you and what would make ordinary weeks work. On your next visit, try your usual routine and compare access to healthcare, schools or the airport according to what matters to your family." },
      { title: "Evaluate the property and residence route together", body: "Compare the locations and homes that suit your plans, including the cost and practicalities of ownership while you are away. If residence is part of the plan, ask Marqués to review the proposed route and investment documentation before you commit to a property." },
      { title: "Bring in your advisers early", body: "If your income, business or assets remain abroad, discuss the implications of your plans with qualified advisers in the relevant jurisdictions. Marqués can coordinate that review with independent professionals once the scope and availability are confirmed." },
    ],
    property: "Explore real estate opportunities",
    residence: "Explore residence by investment",
    consultTitle: "Discuss your plans for Costa Rica",
    service: "Marqués helps you evaluate locations and property opportunities and coordinates your residence application from start to finish with qualified local professionals.",
    consult: "Request a private consultation",
    email: "Contact by email",
    whatsapp: "Hello, I’m considering a second base in Costa Rica and would like to request a private consultation.",
  },
  es: {
    name: "Perspectivas",
    indexIntro: "Perspectivas para clientes privados sobre residencia, bienes raíces y cómo establecer una segunda base en Costa Rica.",
    title: "Una segunda base en Costa Rica",
    intro: "Qué decidir antes de comprar una propiedad, invertir o solicitar la residencia en Costa Rica.",
    sections: [
      { title: "Definí cómo la usarías", body: "Una casa de temporada, un lugar para retirarse y una mudanza permanente responden a rutinas distintas. Pensá cuánto tiempo pasarías aquí, quién vendría con vos y qué necesitarías en una semana normal. En tu próxima visita, probá esa rutina y compará el acceso a centros de salud, colegios o al aeropuerto según las prioridades de tu familia." },
      { title: "Evaluá la propiedad y la vía de residencia en conjunto", body: "Compará las zonas y propiedades que encajan con tus planes, incluidos los costos y el mantenimiento cuando estés fuera del país. Si también considerás la residencia, pedile a Marqués que revise la vía prevista y la documentación de la inversión antes de comprometerte con una propiedad." },
      { title: "Involucrá a tus asesores desde el inicio", body: "Si tus ingresos, tu empresa o tus activos seguirán en el extranjero, revisá las implicaciones con profesionales calificados de las jurisdicciones correspondientes. Marqués puede coordinar esa revisión con especialistas independientes una vez confirmados el alcance y la disponibilidad." },
    ],
    property: "Explorar oportunidades inmobiliarias",
    residence: "Conocer la residencia por inversión",
    consultTitle: "Conversemos sobre tus planes en Costa Rica",
    service: "Marqués te ayuda a evaluar zonas y oportunidades inmobiliarias y se encarga de coordinar tu trámite de residencia de principio a fin con profesionales locales calificados.",
    consult: "Solicitar una consulta privada",
    email: "Contactar por correo",
    whatsapp: "Hola, estoy considerando establecer una segunda base en Costa Rica y me gustaría solicitar una consulta privada.",
  },
  fr: {
    name: "Perspectives",
    indexIntro: "Des repères pour les clients privés qui envisagent de résider, d’investir ou de s’établir à temps partiel au Costa Rica.",
    title: "Un second lieu de vie au Costa Rica",
    intro: "Les décisions à prendre avant d’acheter un bien, d’investir ou de demander un titre de séjour au Costa Rica.",
    sections: [
      { title: "Précisez l’usage que vous en ferez", body: "Une résidence saisonnière, un lieu de retraite et un déménagement permanent répondent à des besoins différents. Déterminez la durée de vos séjours, les personnes qui vous accompagneront et votre quotidien sur place. Lors de votre prochaine visite, testez cette routine et l’accès aux soins, aux écoles ou à l’aéroport selon vos priorités." },
      { title: "Évaluez le bien et la voie de résidence ensemble", body: "Comparez les secteurs et les biens qui conviennent à vos projets, en tenant compte des coûts et de l’entretien en votre absence. Si vous envisagez un titre de séjour, demandez à Marqués d’examiner la voie envisagée et les justificatifs d’investissement avant votre engagement." },
      { title: "Associez vos conseillers dès le départ", body: "Si vos revenus, votre entreprise ou vos actifs restent à l’étranger, examinez les implications avec des professionnels qualifiés dans les juridictions concernées. Marqués peut coordonner cette démarche avec des spécialistes indépendants selon le périmètre et leur disponibilité." },
    ],
    property: "Découvrir les opportunités immobilières",
    residence: "Découvrir la résidence par investissement",
    consultTitle: "Parlons de votre projet au Costa Rica",
    service: "Marqués vous aide à évaluer les secteurs et les biens et coordonne votre demande de titre de séjour de bout en bout avec des professionnels qualifiés sur place.",
    consult: "Demander une consultation privée",
    email: "Nous contacter par e-mail",
    whatsapp: "Bonjour, j’envisage un second lieu de vie au Costa Rica et je souhaiterais une consultation privée.",
  },
  "zh-cn": {
    name: "洞察",
    indexIntro: "为考虑在哥斯达黎加申请居留、置业或建立第二居所的私人客户提供参考。",
    title: "在哥斯达黎加建立第二居所",
    intro: "在哥斯达黎加置业、投资或申请居留前，需要考虑哪些决定？",
    sections: [
      { title: "先明确居住计划", body: "季节性居住、退休生活和长期搬迁，各有不同的日常需求。先考虑每次停留多久、哪些家人会同行，以及平常一周如何安排。下次到访时，可以体验日常生活，并根据家人的需要了解就医、上学或前往机场的便利程度。" },
      { title: "把置业和居留方案一起评估", body: "比较适合家庭计划的地区和房屋，并考虑离境期间的持有成本及维护。如果也计划申请居留，可以在承诺购房之前，请 Marqués 了解拟采用的居留途径和相关投资文件。" },
      { title: "尽早联系专业顾问", body: "如果收入、企业或资产仍在境外，请与相关司法辖区的合格专业人士讨论可能的影响。在确认服务范围和可用性后，Marqués 可协调独立专业人士提供支持。" },
    ],
    property: "查看房地产机会",
    residence: "了解投资居留",
    consultTitle: "与我们讨论您在哥斯达黎加的计划",
    service: "Marqués 协助您评估地区与房地产机会，并与当地合格专业人士全程协调居留申请。",
    consult: "预约私人咨询",
    email: "通过电子邮件联系",
    whatsapp: "您好，我正在考虑在哥斯达黎加建立第二居所，希望预约私人咨询。",
  },
}
