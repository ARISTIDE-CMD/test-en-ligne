import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Essingan Flow Manager",
  description: "Dashboard de gestion des flux de données Essingan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
