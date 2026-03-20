import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/context/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Estanislao Ayala — Frontend Developer",
  description:
    "Portfolio personal de Estanislao Ayala, Frontend Developer especializado en React, TypeScript, Next.js y Design Systems.",
  keywords: [
    "Frontend Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Redux",
    "Estanislao Ayala",
  ],
  authors: [{ name: "Estanislao Ayala" }],
  openGraph: {
    title: "Estanislao Ayala — Frontend Developer",
    description:
      "Portfolio personal de Estanislao Ayala, Frontend Developer con 5+ años de experiencia.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LanguageProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
