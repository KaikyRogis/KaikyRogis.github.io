import type { Project, ProjectShot } from "./types";

function createShot(file: string, pt: string, en: string): ProjectShot {
  return {
    src: `/projects/ominisafety/${file}.webp`,
    alt: { pt: `Tela da OminiSafety: ${pt}`, en: `OminiSafety screen: ${en}` },
    caption: { pt, en },
    width: 1460,
    height: 821,
  };
}

export const ominiSafety: Project = {
  slug: "ominisafety",
  title: "OminiSafety",
  category: {
    pt: "SaaS de Segurança do Trabalho",
    en: "Workplace Safety SaaS",
  },
  status: { pt: "Homologação interna", en: "Internal validation" },
  summary: {
    pt: "Treinamentos, certificados e vencimentos de várias empresas em um lugar só, no lugar das planilhas soltas.",
    en: "Training, certificates and expirations for many companies in one place, instead of scattered spreadsheets.",
  },
  role: {
    pt: "Sócio e Desenvolvedor Full Stack",
    en: "Partner and Full Stack Developer",
  },
  problem: {
    pt: "Planilhas dispersas, certificados, vencimentos, treinamentos e auditorias sem uma visão central.",
    en: "Scattered spreadsheets, certificates, expirations, training and audits without a central view.",
  },
  solution: {
    pt: "Gestão centralizada de treinamentos, conformidade, evidências e certificados validáveis.",
    en: "Centralized management of training, compliance, evidence and verifiable certificates.",
  },
  contribution: {
    pt: "Produto, arquitetura, backend, frontend, modelagem multiempresa e fluxos de conformidade.",
    en: "Product, architecture, backend, frontend, multi-company modeling and compliance workflows.",
  },
  stack: ["Next.js", "NestJS", "Prisma", "PostgreSQL", "Redis", "S3"],
  implemented: {
    pt: [
      "Multiempresa",
      "Perfis de acesso",
      "Cursos",
      "Treinamentos",
      "Certificados",
      "Auditoria",
    ],
    en: [
      "Multi-company",
      "Access roles",
      "Courses",
      "Training",
      "Certificates",
      "Audit",
    ],
  },
  inProgress: {
    pt: ["Homologação interna", "Ajustes de produto"],
    en: ["Internal validation", "Product adjustments"],
  },
  planned: {
    pt: ["Assistente inteligente", "Evolução mobile"],
    en: ["Smart assistant", "Mobile evolution"],
  },
  shots: [
    createShot(
      "dashboard-plataforma",
      "Painel com alertas e vencimentos",
      "Dashboard with alerts and expirations",
    ),
    createShot(
      "gestao-empresas",
      "Gestão de empresas e contratos",
      "Company and contract management",
    ),
    createShot(
      "catalogo-ehs",
      "Catálogo de treinamentos por norma",
      "Training catalog by regulation",
    ),
  ],
  note: {
    pt: "Capturas do produto em ambiente local, com dados demonstrativos.",
    en: "Product screens from a local environment, with demonstration data.",
  },
};
