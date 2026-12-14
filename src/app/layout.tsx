import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://grupo-execute.vercel.app"),
  openGraph: { siteName: "Grupo Execute", locale: "pt_BR", type: "website", title: "Grupo Execute — Sites, sistemas, IA e marketing para vender mais", description: "Do primeiro contato ao fechamento, a gente executa: sites e lojas online, sistemas sob medida, inteligência artificial, marketing, marca e vídeo." },
  twitter: { card: "summary_large_image", title: "Grupo Execute — Sites, sistemas, IA e marketing para vender mais", description: "Do primeiro contato ao fechamento, a gente executa: sites e lojas online, sistemas sob medida, inteligência artificial, marketing, marca e vídeo." },
  title: "Grupo Execute — Sites, sistemas, IA e marketing para vender mais",
  description: "Do primeiro contato ao fechamento, a gente executa: sites e lojas online, sistemas sob medida, inteligência artificial, marketing, marca e vídeo.",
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
