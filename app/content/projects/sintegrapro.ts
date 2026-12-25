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
  status: { pt: "Showcase público", en: "Public showcase" },
  summary: {
    pt: "Processa, corrige e valida arquivos fiscais em rede, com histórico, backup e atualização distribuída.",
    en: "Processes, corrects and validates tax files over a network, with history, backup and distributed updates.",
  },
  role: {
    pt: "Arquitetura, desenvolvimento, testes, interface, documentação e evolução",
    en: "Architecture, development, testing, interface, documentation and evolution",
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
    pt: "Transformei regras operacionais em um fluxo rastreável, com persistência, backup e distribuição de atualizações.",
    en: "I turned operational rules into a traceable workflow with persistence, backup and distributed updates.",
  },
  stack: ["Electron", "Node.js", "PostgreSQL", "NSIS", "PowerShell"],
  implemented: {
    pt: [
      "Desktop",
      "Servidor e estações",
      "PostgreSQL",
      "Backup",
      "Atualizações",
    ],
    en: [
      "Desktop",
      "Server and workstations",
      "PostgreSQL",
      "Backup",
      "Updates",
    ],
  },
  inProgress: { pt: ["Evolução contínua"], en: ["Ongoing evolution"] },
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
    pt: "Capturas reais do showcase público, com informações sensíveis removidas.",
    en: "Real screens from the public showcase, with sensitive information removed.",
  },
};
