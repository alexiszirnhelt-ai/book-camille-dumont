export type PageId = "cover" | "profil" | "portfolio" | "contact";

export const PAGES: { id: PageId; label: string }[] = [
  { id: "cover", label: "Cover" },
  { id: "profil", label: "Profil" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];
