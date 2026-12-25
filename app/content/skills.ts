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
    title: { pt: "Back-end e dados", en: "Back end and data" },
    skills: [
      createSkill("frequent", "SQL / PostgreSQL"),
      createSkill("frequent", "Regras de negócio", "Business rules"),
      createSkill("practical", "Node.js"),
      createSkill("practical", "NestJS"),
      createSkill("practical", "Express"),
      createSkill("practical", "Prisma"),
      createSkill("practical", "SQLite"),
      createSkill("practical", "Redis"),
      createSkill("practical", "MinIO / S3"),
      createSkill("practical", "Autenticação / JWT", "Authentication / JWT"),
      createSkill("practical", "Sistemas multiempresa", "Multi-tenant systems"),
      createSkill("practical", "Modelagem de dados", "Data modeling"),
    ],
  },
  {
    title: { pt: "Qualidade e ferramentas", en: "Quality and tools" },
    skills: [
      createSkill("frequent", "Git / GitHub"),
      createSkill("frequent", "Documentação", "Documentation"),
      createSkill("frequent", "Análise de erros", "Error analysis"),
      createSkill("frequent", "Acesso remoto", "Remote access"),
      createSkill("practical", "Selenium"),
      createSkill("practical", "Power BI"),
      createSkill("practical", "ClickUp"),
      createSkill("practical", "PowerShell"),
      createSkill("learning", "Testes / Playwright", "Testing / Playwright"),
      createSkill("learning", "IA com RAG / Ollama", "AI with RAG / Ollama"),
    ],
  },
  {
    title: { pt: "Infraestrutura e suporte", en: "Infrastructure and support" },
    skills: [
      createSkill("frequent", "Windows"),
      createSkill("frequent", "Sistemas empresariais", "Enterprise systems"),
      createSkill(
        "frequent",
        "Sintegra / SPED Fiscal / EFD Contribuições",
        "Brazilian tax files (Sintegra / SPED)",
      ),
      createSkill("practical", "Docker"),
      createSkill("practical", "Nginx"),
      createSkill("practical", "GitHub Actions"),
      createSkill("practical", "Vercel"),
      createSkill("practical", "SAP"),
      createSkill("practical", "Redes / DNS", "Networks / DNS"),
      createSkill("practical", "Cabeamento / switches", "Cabling / switches"),
      createSkill("practical", "Servidores locais", "Local servers"),
      createSkill("practical", "Backup e restauração", "Backup and recovery"),
    ],
  },
];
