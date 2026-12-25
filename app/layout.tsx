import type { Metadata, Viewport } from "next";

import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/onest";
import "./styles/base.css";
import "./styles/header.css";
import "./styles/hero.css";
import "./styles/about.css";
import "./styles/projects.css";
import "./styles/case-dialog.css";
import "./styles/skills.css";
import "./styles/journey.css";
import "./styles/contact.css";

const DESCRIPTION =
  "Kaiky Rogis transforma problemas reais em sistemas, automações e experiências digitais. Conheça os projetos, as competências e a trajetória.";

export const viewport: Viewport = { themeColor: "#ffc629" };

export const metadata: Metadata = {
  metadataBase: new URL("https://kaikyrogis.github.io"),
  title: "Kaiky Rogis | Desenvolvedor de Sistemas e Automação",
  description: DESCRIPTION,
  applicationName: "Kaiky Rogis",
  authors: [{ name: "Kaiky Rogis", url: "https://kaikyrogis.github.io" }],
  creator: "Kaiky Rogis",
  alternates: {
    canonical: "/",
    languages: { "pt-BR": "/", en: "/en/" },
  },
  robots: { index: true, follow: true },
  manifest: "/site.webmanifest",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Kaiky Rogis",
    description: DESCRIPTION,
    url: "https://kaikyrogis.github.io",
    siteName: "Kaiky Rogis",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Kaiky Rogis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaiky Rogis",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kaiky Rogis Vieira de Jesus",
    alternateName: "Kaiky Rogis",
    url: "https://kaikyrogis.github.io",
    image: "https://kaikyrogis.github.io/desenho/kaiky-colorido.webp",
    jobTitle: "Desenvolvedor de Sistemas e Analista de Sistemas",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coronel Fabriciano",
      addressRegion: "MG",
      addressCountry: "BR",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Centro Universitário do Leste de Minas Gerais — UNILESTE",
    },
    sameAs: [
      "https://github.com/KaikyRogis",
      "https://linkedin.com/in/kaikyrogis",
    ],
    knowsAbout: [
      "TypeScript",
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Automação de processos",
      "Suporte técnico avançado",
    ],
  };
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
