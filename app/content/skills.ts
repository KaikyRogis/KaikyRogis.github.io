import type { LocalizedText, SkillLevel } from "./types";

type Skill = { name: LocalizedText; level: SkillLevel };

type SkillGroup = { title: LocalizedText; skills: Skill[] };

function createSkill(level: SkillLevel, pt: string, en = pt): Skill {
  return { name: { pt, en }, level };
}

export const skillGroups: SkillGroup[] = [
  {
    title: { pt: "Desenvolvimento", en: "Development" },
    skills: [
      createSkill("frequent", "JavaScript"),
      createSkill("frequent", "TypeScript"),
      createSkill("frequent", "HTML / CSS"),
      createSkill("practical", "React / Next.js"),
      createSkill("practical", "APIs REST", "REST APIs"),
      createSkill("practical", "Vite / Tailwind CSS"),
      createSkill("practical", "React Native / Expo"),
      createSkill("practical", "Desktop / Electron"),
      createSkill("practical", "Desktop / Tauri"),
      createSkill("practical", "GSAP / Motion"),
      createSkill("learning", "Java"),
    ],
  },
  {
    title: { pt: "Back-end e Dados", en: "Back End and Data" },
    skills: [
      createSkill("frequent", "SQL / PostgreSQL"),
      createSkill("frequent", "Regras de Negócio", "Business Rules"),
      createSkill("practical", "Node.js"),
      createSkill("practical", "NestJS"),
      createSkill("practical", "Express"),
      createSkill("practical", "Prisma"),
      createSkill("practical", "SQLite"),
      createSkill("practical", "Redis"),
      createSkill("practical", "MinIO / S3"),
      createSkill("practical", "Autenticação / JWT", "Authentication / JWT"),
      createSkill("practical", "Sistemas Multiempresa", "Multi-Tenant Systems"),
      createSkill("practical", "Modelagem de Dados", "Data Modeling"),
    ],
  },
  {
    title: { pt: "Qualidade e Ferramentas", en: "Quality and Tools" },
    skills: [
      createSkill("frequent", "Git / GitHub"),
      createSkill("frequent", "Documentação", "Documentation"),
      createSkill("frequent", "Análise de Erros", "Error Analysis"),
      createSkill("frequent", "Acesso Remoto", "Remote Access"),
      createSkill("practical", "Selenium"),
      createSkill("practical", "Power BI"),
      createSkill("practical", "ClickUp"),
      createSkill("practical", "PowerShell"),
      createSkill("learning", "Testes / Playwright", "Testing / Playwright"),
      createSkill("learning", "IA com RAG / Ollama", "AI with RAG / Ollama"),
    ],
  },
  {
    title: { pt: "Infraestrutura e Suporte", en: "Infrastructure and Support" },
    skills: [
      createSkill("frequent", "Windows"),
      createSkill("frequent", "Sistemas Empresariais", "Enterprise Systems"),
      createSkill(
        "frequent",
        "Sintegra / SPED Fiscal / EFD Contribuições",
        "Brazilian Tax Files (Sintegra / SPED)",
      ),
      createSkill("practical", "Docker"),
      createSkill("practical", "Nginx"),
      createSkill("practical", "GitHub Actions"),
      createSkill("practical", "Vercel"),
      createSkill("practical", "SAP"),
      createSkill("practical", "Redes / DNS", "Networks / DNS"),
      createSkill("practical", "Cabeamento / Switches", "Cabling / Switches"),
      createSkill("practical", "Servidores Locais", "Local Servers"),
      createSkill("practical", "Backup e Restauração", "Backup and Recovery"),
    ],
  },
];
