import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WhatsAppFab from "@/components/WhatsAppFab";
import MotionProvider from "@/components/motion/MotionProvider";
import { site } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  style: ["normal", "italic"],
  axes: ["SOFT", "WONK", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} | Contabilidade em Triunfo/RS`,
    template: `%s | ${site.fullName}`,
  },
  description:
    "Assessoria contábil completa em Triunfo/RS. Atendimento presencial e online. Contabilidade, fiscal, folha e consultoria.",
};

export const viewport: Viewport = {
  themeColor: "#f5f7fb",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${geist.variable} ${geistMono.variable}`}>
      <body className="antialiased font-sans">
        <MotionProvider>
          {children}
          <WhatsAppFab />
        </MotionProvider>
      </body>
    </html>
  );
}
