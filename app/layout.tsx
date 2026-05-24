import Header from "@/components/Header";
import ScrollReveal from "@/components/ScrollReveal";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Laboratório Pró Clínica | Análises Clínicas em Nova Petrópolis",
    template: "%s | Laboratório Pró Clínica"
  },
  description: "Exames clínicos, toxicológico e atendimento próximo em Nova Petrópolis.",
  icons: {
    icon: "/assets/favicon.png",
    shortcut: "/assets/favicon.png",
    apple: "/assets/favicon.png"
  }
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
        <Header />
        {children}
        <ScrollReveal />
      </body>
    </html>
  );
}
