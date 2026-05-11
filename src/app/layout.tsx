import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Atualizaê — Portal de Notícias",
  description:
    "Seu portal de notícias em tempo real. Fique por dentro das últimas atualizações do Brasil com o Atualizaê.",
  keywords: ["notícias", "brasil", "portal", "atualizaê", "IBGE", "tempo real"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
