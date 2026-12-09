import type { Metadata, Viewport } from "next";
import { Poppins, Kaushan_Script } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/brand";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-kaushan",
});

export const metadata: Metadata = {
  title: `${BRAND.name} | ${BRAND.tagline}`,
  description: "Bolsas, bijuterias, pratas e skin care. Peça pelo WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#e5158f",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${poppins.variable} ${kaushan.variable} font-sans text-ink antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}