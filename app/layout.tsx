import type { Metadata, Viewport } from "next";
import { Nunito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://familylist-landing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "FamilyList — Listas de compras, tarefas e metas em família",
  description:
    "Organize compras, afazeres e metas da família em listas compartilhadas que sincronizam em tempo real. Convide por um código de 6 letras, sem cadastro complicado.",
  keywords: ["lista de compras compartilhada", "tarefas em família", "metas familiares", "app família"],
  openGraph: {
    title: "FamilyList — Listas em família, com leveza",
    description: "Compras, tarefas e metas compartilhadas em tempo real com quem você ama.",
    images: [{ url: "/hero.jpg", width: 1152, height: 864, alt: "Família organizando compras na cozinha" }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#D96B43",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${nunito.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
