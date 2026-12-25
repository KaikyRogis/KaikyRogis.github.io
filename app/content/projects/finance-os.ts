import type { Project, ProjectShot } from "./types";

function createShot(file: string, pt: string, en: string): ProjectShot {
  return {
    src: `/projects/finance-os/${file}.webp`,
    alt: { pt: `Tela do FinanceOS: ${pt}`, en: `FinanceOS screen: ${en}` },
    caption: { pt, en },
    width: 1920,
    height: 1080,
  };
}

export const financeOs: Project = {
  slug: "finance-os",
  title: "FinanceOS",
  category: { pt: "Finanças Pessoais", en: "Personal Finance" },
  status: {
    pt: "Em uso pessoal e em evolução",
    en: "In personal use and evolving",
  },
  summary: {
    pt: "Saiba hoje como o mês vai fechar: despesas, cartões, cofrinhos e investimentos no computador e no celular.",
    en: "Know today how the month will end: expenses, cards, savings and investments on desktop and phone.",
  },
  role: {
    pt: "Idealização, Arquitetura e Desenvolvimento Full Stack",
    en: "Concept, Architecture and Full Stack Development",
  },
  problem: {
    pt: "Informações financeiras pessoais distribuídas entre diferentes controles.",
    en: "Personal financial information spread across different tools.",
  },
  solution: {
    pt: "Uma visão integrada de saldo, cartões, faturas, limites de gasto, cofrinhos e investimentos.",
    en: "An integrated view of balance, cards, statements, spending limits, savings and investments.",
  },
  contribution: {
    pt: "Modelei os domínios financeiros e conectei interface, API e PostgreSQL em uma experiência única.",
    en: "I modeled the financial domains and connected interface, API and PostgreSQL into one experience.",
  },
  stack: [
    "React",
    "Vite",
    "Tauri",
    "React Native / Expo",
    "NestJS",
    "Prisma",
    "PostgreSQL",
  ],
  implemented: {
    pt: [
      "Web e celular",
      "API",
      "PostgreSQL",
      "Cartões e faturas",
      "Limites de gasto",
      "Cofrinhos e investimentos",
      "Relatórios",
      "Lista do que comprar",
      "Assistente com ChatGPT",
    ],
    en: [
      "Web and phone",
      "API",
      "PostgreSQL",
      "Cards and statements",
      "Spending limits",
      "Savings and investments",
      "Reports",
      "Shopping wishlist",
      "ChatGPT assistant",
    ],
  },
  inProgress: {
    pt: ["Refinamento de fluxos"],
    en: ["Flow refinement"],
  },
  planned: {
    pt: ["Automações adicionais"],
    en: ["More automation"],
  },
  shots: [
    createShot("painel", "Painel com a previsão do mês", "Month forecast"),
    createShot("cartoes", "Cartões e faturas", "Cards and statements"),
    createShot("relatorio-do-mes", "Relatório do mês", "Monthly report"),
    createShot("transacoes", "Transações", "Transactions"),
    createShot("cofrinhos", "Cofrinhos", "Savings"),
    createShot("investimentos", "Investimentos", "Investments"),
    createShot("entrada", "Tela de entrada", "Sign-in screen"),
  ],
  phoneShot: {
    src: "/projects/finance-os/celular.webp",
    alt: { pt: "FinanceOS no celular", en: "FinanceOS on a phone" },
    caption: { pt: "Entrada no celular", en: "Sign-in on a phone" },
    width: 780,
    height: 1688,
  },
  note: {
    pt: "Telas da versão atual, com dados fictícios.",
    en: "Screens from the current version, with fictional data.",
  },
};
