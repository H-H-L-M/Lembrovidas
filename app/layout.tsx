import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lembrovidas — um passo de cada vez",
  description: "Tarefas, notas, projetos e foco em um lugar tranquilo.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
