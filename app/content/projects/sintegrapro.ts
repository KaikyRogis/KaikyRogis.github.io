import type { Project, ProjectShot } from "./types";

function createShot(file: string, pt: string, en: string): ProjectShot {
  return {
    src: `/projects/sintegra/${file}.webp`,
    alt: { pt: `Tela do SintegraPro: ${pt}`, en: `SintegraPro screen: ${en}` },
    caption: { pt, en },
    width: 1920,
    height: 1032,
  };
}

export const sintegraPro: Project = {
  slug: "sintegrapro",
  title: "SintegraPro",
  category: { pt: "Sistema desktop fiscal", en: "Tax desktop app" },
  status: {
    pt: "Projeto autoral, em evolução",
    en: "My own project, evolving",
  },
  summary: {
    pt: "Processa o Sintegra e corrige SPED Fiscal e SPED Contribuições, em rede, com histórico e backup.",
    en: "Processes Sintegra files and corrects SPED Fiscal and SPED Contribuições (Brazilian tax files) over a network, with history and backup.",
  },
  role: {
    pt: "Criado e desenvolvido só por mim, de ponta a ponta",
    en: "Created and developed by me alone, end to end",
  },
  problem: {
    pt: "Processos fiscais complexos, sujeitos a erros e que exigem rastreabilidade, padronização e validação.",
    en: "Complex, error-prone tax workflows that require traceability, standardization and validation.",
  },
  solution: {
    pt: "Sistema desktop com fluxo guiado, histórico operacional e administração de servidor e estações.",
    en: "A desktop app with guided workflows, operational history, and server and workstation administration.",
  },
  contribution: {
    pt: "Desenvolvi o sistema inteiro sozinho e transformei regras operacionais em um fluxo rastreável, com persistência, backup e distribuição de atualizações.",
    en: "I built the whole system on my own and turned operational rules into a traceable workflow with persistence, backup and distributed updates.",
  },
  stack: ["Electron", "Node.js", "PostgreSQL", "NSIS", "PowerShell"],
  implemented: {
    pt: [
      "Processamento do Sintegra",
      "Correção de SPED Fiscal",
      "Correção de SPED Contribuições",
      "Desktop",
      "Servidor e estações",
      "PostgreSQL",
      "Backup",
      "Atualizações",
    ],
    en: [
      "Sintegra processing",
      "SPED Fiscal correction",
      "SPED Contribuições correction",
      "Desktop",
      "Server and workstations",
      "PostgreSQL",
      "Backup",
      "Updates",
    ],
  },
  inProgress: { pt: ["Gestor fiscal"], en: ["Tax manager"] },
  planned: { pt: [], en: [] },
  shots: [
    createShot(
      "processar-sintegra",
      "Processamento SINTEGRA",
      "SINTEGRA processing",
    ),
    createShot(
      "dashboard-overview",
      "Dashboard operacional",
      "Operations dashboard",
    ),
    createShot(
      "historico-operacional",
      "Histórico e rastreabilidade",
      "History and traceability",
    ),
    createShot(
      "configuracao-estacao",
      "Configuração da estação",
      "Workstation setup",
    ),
    createShot(
      "backup-atualizacoes-servidor",
      "Backup e atualizações",
      "Backup and updates",
    ),
    createShot("ajuda-guia-rapido", "Guia rápido do sistema", "Quick guide"),
  ],
  note: {
    pt: "Telas do showcase público, de uma versão anterior, com informações sensíveis removidas.",
    en: "Screens from the public showcase, from an earlier version, with sensitive information removed.",
  },
};
