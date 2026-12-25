import type { Metadata } from "next";
import { PortfolioPage } from "../components/PortfolioPage";

const DESCRIPTION =
  "Kaiky Rogis turns real problems into systems, automation and digital experiences. See the projects, skills and journey.";

export const metadata: Metadata = {
  title: "Kaiky Rogis | Systems and Automation Developer",
  description: DESCRIPTION,
  alternates: {
    canonical: "/en/",
    languages: { "pt-BR": "/", en: "/en/" },
  },
  openGraph: {
    title: "Kaiky Rogis",
    description: DESCRIPTION,
    url: "https://kaikyrogis.github.io/en/",
    locale: "en_US",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaiky Rogis",
    description: DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function EnglishPortfolio() {
  return <PortfolioPage locale="en" />;
}
