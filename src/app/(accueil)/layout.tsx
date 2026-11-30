import { SiteShell } from "@/components/layout/site-shell";

// L'accueil se termine par la section des villes, qui tient lieu de pied de page
export default function HomeLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
