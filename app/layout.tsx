import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppBtn from "../components/WhatsAppBtn";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lavanderia Brasília | Express Service B2B",
  description: "Soluções industriais de lavanderia em Brasília. Qualidade, rapidez e sustentabilidade para sua empresa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.className} bg-slate-50`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <WhatsAppBtn />
        <Footer />
      </body>
    </html>
  );
}