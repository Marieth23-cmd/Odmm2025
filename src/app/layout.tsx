import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Oddm-Campeonato de Golf",
  description: "Ordem de Mérito Mangais 2025 - O Evento de Golf Mais Prestigiado do País",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}