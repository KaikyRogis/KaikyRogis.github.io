import type { Project } from "./types";

export const financeOs: Project = {
  slug: "finance-os",
  title: "FinanceOS",
  category: { pt: "Finanças pessoais", en: "Personal finance" },
  status: {
    pt: "Em uso pessoal e em evolução",
    en: "In personal use and evolving",
  },
  summary: {
    pt: "Saiba hoje como o mês vai fechar: despesas, cartões, objetivos e planejamento no computador e no celular.",
    en: "Know today how the month will end: expenses, cards, goals and planning on desktop and phone.",
  },
  role: {
    pt: "Idealização, arquitetura e desenvolvimento full stack",
    en: "Concept, architecture and full stack development",
  },
  problem: {
    pt: "Informações financeiras pessoais distribuídas entre diferentes controles.",
    en: "Personal financial information spread across different tools.",
  },
  solution: {
    pt: "Uma visão integrada de saldo, cartões, faturas, planejamento e wishlist.",
    en: "An integrated view of balance, cards, statements, planning and wishlist.",
  },
  contribution: {
    pt: "Modelei os domínios financeiros e conectei interface, API e PostgreSQL em uma experiência única.",
    en: "I modeled the financial domains and connected interface, API and PostgreSQL into one experience.",
  },
  stack: ["Monorepo", "Web", "Mobile", "API", "PostgreSQL"],
  implemented: {
    pt: [
      "Web e celular",
      "API",
      "PostgreSQL",
      "Cartões e faturas",
      "Planejamento",
      "Wishlist",
    ],
    en: [
      "Web and phone",
      "API",
      "PostgreSQL",
      "Cards and statements",
      "Planning",
      "Wishlist",
    ],
  },
  inProgress: {
    pt: ["Relatórios", "Refinamento de fluxos"],
    en: ["Reports", "Flow refinement"],
  },
  planned: {
    pt: ["Assistente inteligente", "Automações adicionais"],
    en: ["Smart assistant", "More automation"],
  },
  shots: [
    {
      src: "/projects/finance-os/entrada.webp",
      alt: {
        pt: "Tela de entrada da nova versão do FinanceOS",
        en: "Sign-in screen of the new FinanceOS version",
      },
      caption: { pt: "Entrada da versão nova", en: "New version sign-in" },
      width: 1920,
      height: 1080,
    },
    {
      src: "/projects/finance-os/pedir-acesso.webp",
      alt: {
        pt: "Tela de pedido de acesso do FinanceOS",
        en: "FinanceOS access request screen",
      },
      caption: { pt: "Pedido de acesso", en: "Access request" },
      width: 1920,
      height: 1080,
    },
  ],
  phoneShot: {
    src: "/projects/finance-os/celular.webp",
    alt: { pt: "FinanceOS no celular", en: "FinanceOS on a phone" },
    caption: { pt: "A mesma entrada no celular", en: "Same screen on a phone" },
    width: 780,
    height: 1688,
  },
  note: {
    pt: "Capturas da versão atual. As telas internas guardam dados pessoais e não aparecem aqui.",
    en: "Screens from the current version. Internal screens hold personal data and are not shown here.",
  },
};
