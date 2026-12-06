import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://grupo-execute.vercel.app"),
  openGraph: { siteName: "Grupo Execute", locale: "pt_BR", type: "website", title: "Grupo Execute — Tecnologia, estratégia e execução", description: "Transformamos ideias em estruturas, produtos e operações: tecnologia, IA, automação, marketing e inteligência comercial." },
  twitter: { card: "summary_large_image" },
  title: "Grupo Execute — Tecnologia, estratégia e execução",
  description: "Transformamos ideias em estruturas, produtos e operações: tecnologia, IA, automação, marketing e inteligência comercial.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
