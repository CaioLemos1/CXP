/**
 * CONFIGURAÇÃO CENTRAL DO SITE
 * ---------------------------------------------------------------
 * Todas as informações institucionais e de contato ficam aqui.
 * Campos marcados com `PENDENTE` não constam nos materiais oficiais
 * enviados e devem ser preenchidos/confirmados antes da publicação.
 * Valores `null` são omitidos automaticamente da interface.
 */

export type TeamMember = {
  id: string;
  name: string;
  roles: string[];
  bio: string;
  quote: string;
  credentials: string[];
  /** Pilares do perfil (Portfólio Comercial 3.0). */
  pillars: { title: string; text: string }[];
  /** WhatsApp direto (DDI + DDD, apenas dígitos). */
  whatsapp: string;
  photo: { src: string; width: number; height: number };
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  locale: string;
  /** URL pública definitiva. Defina NEXT_PUBLIC_SITE_URL no ambiente de produção. */
  url: string;
  region: string;
  contact: {
    /** WhatsApp principal (DDI + DDD, apenas dígitos). Fonte: Portfólio Comercial 3.0, "Fale Conosco". */
    whatsapp: string;
    whatsappConfirmed: boolean;
    /** O Portfólio 3.0 não traz e-mail; mantido o do portfólio anterior. PENDENTE: confirmar. */
    email: string;
    /** Fonte: Portfólio Comercial 3.0. PENDENTE: confirmar cidade/UF (o portfólio cita só rua, número e bairro). */
    address: string | null;
  };
  social: {
    instagram: { handle: string; url: string } | null;
  };
  legal: {
    legalName: string;
    /** PENDENTE: CNPJ não consta nos materiais enviados. Não inventar. */
    cnpj: string | null;
    /** PENDENTE: encarregado(a) pelo tratamento de dados (LGPD, art. 41). */
    dataProtectionOfficer: string | null;
    /** E-mail para solicitações de titulares (LGPD). Usa o contato oficial até haver um canal dedicado. */
    privacyEmail: string;
    lastUpdated: string;
  };
  people: {
    founder: string;
    /** Fonte: portfólio institucional anterior ("Quem Somos"). */
    cofounder: string;
  };
  team: TeamMember[];
  messages: {
    default: string;
  };
  images: {
    logo: { src: string; width: number; height: number };
    /** Foto principal (hero). */
    hero: { src: string; width: number; height: number };
    /** Foto do casal fundador (seção "Quem Somos"). */
    couple: { src: string; width: number; height: number };
  };
};

const FALLBACK_URL = "http://localhost:3000";

export const siteConfig: SiteConfig = {
  name: "CXP Crédito & Investimentos",
  shortName: "CXP",
  tagline: "Antes do crédito, vem o conhecimento.",
  description:
    "Soluções em crédito, consórcios, educação e planejamento financeiro. A CXP transforma conhecimento financeiro em oportunidades de crescimento e construção patrimonial.",
  locale: "pt_BR",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? FALLBACK_URL).replace(/\/+$/, ""),
  region: "Porto Velho · Rondônia",
  contact: {
    whatsapp: "5569993540460",
    whatsappConfirmed: true,
    email: "timecpconsultoria@gmail.com",
    address: "Av. Campos Sales, nº 2437 – Centro, Porto Velho – RO",
  },
  social: {
    instagram: { handle: "@cxpinvestimentos", url: "https://www.instagram.com/cxpinvestimentos/" },
  },
  legal: {
    legalName: "CXP Crédito & Investimentos",
    cnpj: null,
    dataProtectionOfficer: null,
    privacyEmail: "timecpconsultoria@gmail.com",
    lastUpdated: "2026-11-13",
  },
  people: {
    founder: "Pedro Fonseca",
    cofounder: "Cristiana Fonseca",
  },
  // Textos do Portfólio Comercial 3.0 (resumidos, sem alterar fatos).
  team: [
    {
      id: "pedro-fonseca",
      name: "Pedro Fonseca",
      roles: ["CEO e fundador da CXP", "Empreendedor e Estrategista Financeiro"],
      bio: "Com 25 anos de experiência profissional, construiu sua trajetória no empreendedorismo, na gestão comercial e no mercado financeiro. Em 2017, fundou a CP Assessoria de Crédito, base que deu origem à evolução estratégica da CXP.",
      quote: "Não se trata apenas de acessar recursos. Trata-se de saber como utilizá-los com inteligência.",
      credentials: [],
      pillars: [
        {
          title: "Trajetória",
          text: "Iniciou sua jornada profissional aos 17 anos e, aos 23, deu um passo decisivo no empreendedorismo.",
        },
        {
          title: "Experiência de mercado",
          text: "Crédito, relacionamento com instituições financeiras, negociação e estruturação de operações.",
        },
        {
          title: "Visão",
          text: "O crédito deve ser usado com estratégia, clareza e responsabilidade, para fortalecer o patrimônio.",
        },
      ],
      whatsapp: "5569993540460",
      photo: { src: "/images/pedro-retrato.jpg", width: 1100, height: 1956 },
    },
    {
      id: "matheus-torrente",
      name: "Matheus Torrente",
      roles: ["Economista", "Especialista em Investimentos", "Educador Financeiro"],
      bio: "Economista graduado pela Unir, registrado no CORECON-RO, reúne conhecimentos em economia, investimentos, educação financeira e organização de recursos pessoais e empresariais.",
      quote: "Conhecimento econômico aplicado para multiplicar patrimônio com estratégia.",
      credentials: ["CORECON-RO nº 782", "Autor de 2 livros", "Criador do App Torrente", "TV, Rádio e Podcast"],
      pillars: [
        {
          title: "Atuação técnica",
          text: "Consultoria financeira, organização de recursos, análise econômica e planejamento para pessoas e empresas.",
        },
        {
          title: "Educação financeira",
          text: "Conhecimento prático por meio de conteúdos, orientações e estratégias para decisões mais conscientes.",
        },
        {
          title: "Presença e autoridade",
          text: "Atuação em mídia, perícia financeira judicial e comunicação especializada.",
        },
      ],
      whatsapp: "5569992162700",
      photo: { src: "/images/matheus-retrato.jpg", width: 1100, height: 1650 },
    },
  ],
  messages: {
    default:
      "Olá! Conheci a CXP pelo site e gostaria de conversar com a equipe sobre planejamento financeiro e soluções para meus objetivos.",
  },
  images: {
    logo: { src: "/images/logo-cxp.png", width: 709, height: 362 },
    hero: { src: "/images/pedro-hero.jpg", width: 1400, height: 2100 },
    couple: { src: "/images/casal-pedro-cristiana.jpg", width: 1100, height: 1956 },
  },
};

export const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#solucoes", label: "Soluções" },
  { href: "#sobre", label: "Quem Somos" },
  { href: "#especialistas", label: "Especialistas" },
  { href: "#resultados", label: "Resultados" },
  { href: "#contato", label: "Contato" },
] as const;
