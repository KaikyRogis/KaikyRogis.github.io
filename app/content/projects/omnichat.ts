import type { Project, ProjectShot } from "./types";

function createShot(file: string, pt: string, en: string): ProjectShot {
  return {
    src: `/projects/omnichat/${file}.webp`,
    alt: { pt: `Tela do OmniChat: ${pt}`, en: `OmniChat screen: ${en}` },
    caption: { pt, en },
    width: 1920,
    height: 1080,
  };
}

export const omniChat: Project = {
  slug: "omnichat",
  title: "OmniChat",
  category: {
    pt: "Atendimento multidepartamental",
    en: "Multi-department customer service",
  },
  status: {
    pt: "Em desenvolvimento, em dupla",
    en: "In development, as a duo",
  },
  summary: {
    pt: "Central de atendimento com filas, conversas e agenda, criada junto com Hauan Felipe.",
    en: "Customer service hub with queues, conversations and a calendar, built together with Hauan Felipe.",
  },
  role: { pt: "Backend e arquitetura", en: "Backend and architecture" },
  problem: {
    pt: "Atendimentos, departamentos e retornos precisam compartilhar contexto em uma operação central.",
    en: "Customer interactions, departments and follow-ups need shared context in one central operation.",
  },
  solution: {
    pt: "Central de atendimento com filas, conversas, agenda e base para integrações futuras.",
    en: "Service hub with queues, conversations, a calendar and a foundation for future integrations.",
  },
  contribution: {
    pt: "Sou responsável pelo backend e pela arquitetura. O frontend mostrado foi desenvolvido por Hauan Felipe.",
    en: "I am responsible for the backend and architecture. The frontend shown was developed by Hauan Felipe.",
  },
  stack: [],
  implemented: {
    pt: [
      "Frontend colaborativo",
      "Filas",
      "Departamentos",
      "Conversas",
      "Agenda",
    ],
    en: [
      "Collaborative frontend",
      "Queues",
      "Departments",
      "Conversations",
      "Calendar",
    ],
  },
  inProgress: {
    pt: ["Backend", "Integração frontend/backend"],
    en: ["Backend", "Frontend/backend integration"],
  },
  planned: {
    pt: ["Meta API", "IA", "VoIP", "Automações"],
    en: ["Meta API", "AI", "VoIP", "Automation"],
  },
  shots: [
    createShot(
      "central-atendimento",
      "Filas, conversas e comentários internos",
      "Queues, conversations and internal comments",
    ),
    createShot(
      "agenda",
      "Agenda de compromissos e retornos",
      "Appointment and follow-up calendar",
    ),
    createShot("login", "Acesso ao painel", "Dashboard access"),
  ],
  note: {
    pt: "Capturas do frontend colaborativo, com conteúdo demonstrativo.",
    en: "Screens from the collaborative frontend, with demonstration content.",
  },
  partner: {
    credit: {
      pt: "Ver o frontend de Hauan Felipe no GitHub",
      en: "See Hauan Felipe's frontend on GitHub",
    },
    url: "https://github.com/HauanFelipe/Chat/tree/frontend-hauan",
  },
};
