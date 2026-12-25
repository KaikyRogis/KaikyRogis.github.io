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
      createSkill("practical", "Desktop / Tauri"),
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
      createSkill("practical", "Prisma"),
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
      createSkill("learning", "Testes", "Testing"),
    ],
  },
  {
    title: { pt: "Infraestrutura e suporte", en: "Infrastructure and support" },
    skills: [
      createSkill("frequent", "Windows"),
      createSkill("frequent", "Sistemas empresariais", "Enterprise systems"),
      createSkill("practical", "Redes / DNS", "Networks / DNS"),
      createSkill("practical", "Cabeamento / switches", "Cabling / switches"),
      createSkill("practical", "Servidores locais", "Local servers"),
      createSkill("practical", "Backup e restauração", "Backup and recovery"),
    ],
  },
];
