import type { ProjectKey } from "./types";

const whatsappNumber = "393242517364";

export const site = {
  name: "Cristian Colletti",
  fullName: "Cristian Luciano Colletti",
  givenName: "Cristian",
  additionalName: "Luciano",
  familyName: "Colletti",
  alias: "Tian",
  photo: "/me/cristian-colletti-800.webp",
  url: "https://colletticristian.it",
  city: "Parma",
  region: "PR",
  country: "IT",
  contactHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "13:00", closes: "20:00" },
  skills: ["Next.js", "React", "Astro", "Vite", "SQLite", "WordPress", "Git", "Linux", "Nginx", "NAS"],
  email: "info@colletticristian.it",
  phoneDisplay: "+39 324 251 7364",
  phoneHref: "tel:+393242517364",
  whatsappDisplay: "+39 324 251 7364",
  formEndpoint: "/api/contact",
  profiles: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/cristian-colletti-0137b31b2/" },
    { label: "GitHub", href: "https://github.com/Tian-MC" },
    { label: "ProntoPro", href: "https://prontopro.it/pro/cristian-colletti-parma-parma-servizi-informatici-e-riparazioni_89863667" },
    { label: "Arrotonda", href: "https://arrotonda.com/inserzionista/cristian-colletti/" },
  ],
  // Annunci commerciali: non sono profili della persona, quindi niente sameAs.
  listings: [
    { label: "Arrotonda", service: "support", href: "https://arrotonda.com/annuncio/assistenza-informatica-a-parma-e-provincia/" },
  ],
  repo: "https://github.com/Tian-MC/colletticristian.it",
} as const;

export const projectDomains: Partial<Record<ProjectKey, string>> = {
  mascari: "mascariassicurazioni.it",
  ducato: "ducato-nerd.vercel.app",
  vip: "visualitalianproject.it",
};

export function whatsappHref(text: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}
