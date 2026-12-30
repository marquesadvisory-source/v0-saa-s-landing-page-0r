import type { Locale } from "@/lib/i18n/config"

type InquiryCopy = {
  eyebrow: string; title: string; intro: string; nextTitle: string; nextBody: string; emailTitle: string; emailBody: string;
  formTitle: string; formIntro: string; firstName: string; lastName: string; company: string; role: string; email: string;
  profile: string; objective: string; sector: string; range: string; rangeHint: string; horizon: string; detail: string;
  select: string; optional: string; profiles: string[]; objectives: string[]; sectors: string[]; horizons: string[];
  consentPrefix: string; privacy: string; consentSuffix: string; noSensitive: string; submit: string; sent: string; sentBody: string; required: string;
}
export const inquiryCopy: Record<Locale, InquiryCopy> = {
  en: {
    eyebrow:"INSTITUTIONAL INQUIRY", title:"Let’s discuss your investment objectives.", intro:"Tell us what you intend to achieve in Costa Rica. We can start with a private conversation about your investment mandate, development project or strategic asset.",
    nextTitle:"What happens next?", nextBody:"Our team reviews the information you share to determine the relevance of a possible opportunity or advisory mandate. If appropriate, we will coordinate a private discussion. No investment commitment is required.",
    emailTitle:"Prefer a direct introduction?", emailBody:"You may also contact Marqués directly by email.",
    formTitle:"Your institutional inquiry", formIntro:"A few details help us understand your objectives. Fields marked * are required.",
    firstName:"First name", lastName:"Last name", company:"Firm or organization (or independent investor)", role:"Position / role", email:"Professional email",
    profile:"Which best describes you?", objective:"What would you like to accomplish?", sector:"Sector of interest", range:"Indicative capital or investment range", rangeHint:"Include currency, if known", horizon:"Investment horizon", detail:"Briefly describe your objective",
    select:"Select an option", optional:"Optional",
    profiles:["Private investor / LP","Developer / GP","Family office / Fund","Asset or business owner","Other institutional or capital partner"],
    objectives:["Acquire or invest in real assets","Structure a development project","Explore capital or strategic partnership","Consider sale, recapitalization or expansion","General institutional inquiry"],
    sectors:["Industrial & logistics","Strategic real estate","Hospitality","Income-producing assets / infrastructure","Other / multiple sectors"],
    horizons:["Within 6 months","6–12 months","12+ months","Exploring opportunities"],
    consentPrefix:"I have read the", privacy:"Privacy Policy", consentSuffix:"and consent to Marqués processing my information to respond to this inquiry and maintain an appropriate record.",
    noSensitive:"Please do not include passports, banking information, confidential documents or sensitive personal data.",
    submit:"Send institutional inquiry", sent:"Thank you for reaching out.", sentBody:"If you have just submitted your inquiry, our team will review it. For direct assistance, contact presidencia@marquescr.com.", required:"Complete all required fields.",
  },
  es: {
    eyebrow:"CONSULTA INSTITUCIONAL", title:"Conversemos sobre sus objetivos de inversión.", intro:"Cuéntenos qué desea lograr en Costa Rica. Podemos comenzar con una conversación privada sobre su mandato de inversión, proyecto de desarrollo o activo estratégico.",
    nextTitle:"¿Qué sucede después?", nextBody:"Nuestro equipo revisa la información compartida para determinar la pertinencia de una posible oportunidad o mandato de asesoría. Si corresponde, coordinaremos una conversación privada. No requiere compromiso de inversión.",
    emailTitle:"¿Prefiere una presentación directa?", emailBody:"También puede contactar a Marqués directamente por correo.",
    formTitle:"Su consulta institucional", formIntro:"Unos pocos datos nos ayudan a comprender sus objetivos. Los campos con * son obligatorios.",
    firstName:"Nombre", lastName:"Apellidos", company:"Firma u organización (o inversionista independiente)", role:"Cargo / función", email:"Correo profesional",
    profile:"¿Cuál perfil lo describe mejor?", objective:"¿Qué desea lograr?", sector:"Sector de interés", range:"Rango indicativo de capital o inversión", rangeHint:"Indique la moneda, si la conoce", horizon:"Horizonte de inversión", detail:"Describa brevemente su objetivo",
    select:"Seleccione una opción", optional:"Opcional",
    profiles:["Inversionista privado / LP","Desarrollador / GP","Family office / Fondo","Propietario de activo o empresa","Otro socio institucional o de capital"],
    objectives:["Adquirir o invertir en activos reales","Estructurar un proyecto de desarrollo","Explorar capital o una alianza estratégica","Considerar venta, recapitalización o expansión","Consulta institucional general"],
    sectors:["Industrial y logística","Inmuebles estratégicos","Hotelería","Activos generadores de ingresos / infraestructura","Otros / múltiples sectores"],
    horizons:["Dentro de 6 meses","6–12 meses","Más de 12 meses","Explorando oportunidades"],
    consentPrefix:"He leído la", privacy:"Política de Privacidad", consentSuffix:"y consiento que Marqués trate mis datos para responder esta consulta y mantener un registro apropiado de ella.",
    noSensitive:"No incluya pasaportes, datos bancarios, documentos confidenciales ni datos personales sensibles.",
    submit:"Enviar consulta institucional", sent:"Gracias por contactarnos.", sentBody:"Si acaba de enviar su consulta, nuestro equipo la revisará. Para asistencia directa, contacte presidencia@marquescr.com.", required:"Complete todos los campos obligatorios.",
  },
  fr: {
    eyebrow:"DEMANDE INSTITUTIONNELLE", title:"Parlons de vos objectifs d’investissement.", intro:"Indiquez-nous ce que vous souhaitez réaliser au Costa Rica. Nous pouvons commencer par un échange privé sur votre mandat d’investissement, votre projet de développement ou votre actif stratégique.",
    nextTitle:"Que se passe-t-il ensuite ?", nextBody:"Notre équipe examine les informations partagées afin d’évaluer la pertinence d’une opportunité ou d’un mandat de conseil. Si cela s’avère pertinent, nous organiserons un échange privé. Aucun engagement d’investissement n’est requis.",
    emailTitle:"Vous préférez une prise de contact directe ?", emailBody:"Vous pouvez également contacter Marqués directement par e-mail.",
    formTitle:"Votre demande institutionnelle", formIntro:"Quelques informations nous aident à comprendre vos objectifs. Les champs marqués * sont obligatoires.",
    firstName:"Prénom", lastName:"Nom", company:"Société ou organisation (ou investisseur indépendant)", role:"Fonction / rôle", email:"E-mail professionnel",
    profile:"Quel profil vous décrit le mieux ?", objective:"Quel objectif souhaitez-vous atteindre ?", sector:"Secteur d’intérêt", range:"Fourchette indicative de capital ou d’investissement", rangeHint:"Précisez la devise, si connue", horizon:"Horizon d’investissement", detail:"Décrivez brièvement votre objectif",
    select:"Sélectionnez une option", optional:"Facultatif",
    profiles:["Investisseur privé / LP","Promoteur / GP","Family office / Fonds","Propriétaire d’actif ou d’entreprise","Autre partenaire institutionnel ou financier"],
    objectives:["Acquérir ou investir dans des actifs réels","Structurer un projet de développement","Explorer un financement ou un partenariat stratégique","Envisager une cession, recapitalisation ou extension","Demande institutionnelle générale"],
    sectors:["Industrie et logistique","Immobilier stratégique","Hôtellerie","Actifs générateurs de revenus / infrastructures","Autres / plusieurs secteurs"],
    horizons:["Dans les 6 mois","6–12 mois","Plus de 12 mois","Exploration des opportunités"],
    consentPrefix:"J’ai lu la", privacy:"Politique de confidentialité", consentSuffix:"et consens au traitement de mes informations par Marqués pour répondre à cette demande et en conserver une trace appropriée.",
    noSensitive:"Ne joignez aucun passeport, renseignement bancaire, document confidentiel ou donnée personnelle sensible.",
    submit:"Envoyer la demande institutionnelle", sent:"Merci de nous avoir contactés.", sentBody:"Si vous venez de soumettre votre demande, notre équipe l’examinera. Pour une assistance directe, contactez presidencia@marquescr.com.", required:"Complétez tous les champs obligatoires.",
  },
  "zh-cn": {
    eyebrow:"机构咨询", title:"让我们讨论您的投资目标。", intro:"请告诉我们您希望在哥斯达黎加实现什么。我们可就您的投资委托、开发项目或战略资产展开私下沟通。",
    nextTitle:"接下来会怎样？", nextBody:"我们的团队将审阅您提供的信息，判断是否存在相关机会或咨询委托。如适当，我们将协调私下沟通。无需作出投资承诺。",
    emailTitle:"更倾向于直接联系？", emailBody:"您也可以通过电子邮件直接联系 Marqués。",
    formTitle:"机构咨询", formIntro:"请提供少量信息，帮助我们了解您的目标。带 * 的字段为必填项。",
    firstName:"名字", lastName:"姓氏", company:"公司或机构（或独立投资者）", role:"职位 / 角色", email:"工作邮箱",
    profile:"请选择您的身份", objective:"您希望实现什么目标？", sector:"关注行业", range:"预计资本或投资范围", rangeHint:"如已知，请注明币种", horizon:"投资期限", detail:"简要说明您的目标",
    select:"请选择", optional:"选填",
    profiles:["私人投资者 / LP","开发商 / GP","家族办公室 / 基金","资产或企业所有者","其他机构或资本合作伙伴"],
    objectives:["收购或投资实物资产","构建开发项目投资架构","探索资本或战略合作","考虑出售、资本重组或扩张","一般机构咨询"],
    sectors:["工业与物流","战略性房地产","酒店与接待业","收益型资产 / 基础设施","其他 / 多个行业"],
    horizons:["6 个月内","6–12 个月","12 个月以上","正在探索机会"],
    consentPrefix:"我已阅读", privacy:"隐私政策", consentSuffix:"并同意 Marqués 为回应本次咨询和保留适当记录而处理我的信息。",
    noSensitive:"请勿提交护照、银行信息、保密文件或敏感个人数据。",
    submit:"发送机构咨询", sent:"感谢您的联系。", sentBody:"如果您刚刚提交了咨询，我们的团队将进行审阅。如需直接协助，请联系 presidencia@marquescr.com。", required:"请填写所有必填字段。",
  },
}
