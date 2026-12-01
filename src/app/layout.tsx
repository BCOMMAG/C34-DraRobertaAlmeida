import type { Metadata, Viewport } from "next";
import { Outfit, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { LayoutShell } from "@/components/LayoutShell";
import { generateClinicSchema } from "@/lib/schema";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F7F6" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1622" },
  ],
  width: "device-width",
  initialScale: 1,
};

const siteUrl = "https://drarobertaalmeida.pages.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dra. Roberta Almeida | Dentista & Implante Dentário no Capão Raso, Curitiba",
    template: "%s | Dra. Roberta Almeida — Odontologia Integrada",
  },
  description:
    "Consultório odontológico Dra. Roberta Almeida no Capão Raso, Curitiba - PR desde 2012. Implantes Dentários, Invisalign, Aparelhos, Próteses, Clareamento, Canal e Extração de Siso.",
  keywords: [
    "Dra Roberta Almeida Curitiba",
    "Implante Dentário Curitiba Capão Raso",
    "Dentista Capão Raso Curitiba",
    "Invisalign Curitiba",
    "Prótese Total Dentadura Curitiba",
    "Extração de Siso Curitiba",
    "Clareamento Dental Capão Raso",
    "Tratamento de Canal Curitiba",
  ],
  authors: [{ name: "Dra. Roberta Almeida" }],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Dra. Roberta Almeida | Odontologia Integrada & Implante Dentário em Curitiba",
    description:
      "Atendimento odontológico completo desde 2012 no Capão Raso, Curitiba. Implantes, Invisalign, Próteses, Canal e Cirurgias em ambiente acolhedor.",
    url: siteUrl,
    siteName: "Dra. Roberta Almeida — Odontologia Integrada",
    images: [
      {
        url: `${siteUrl}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Dra. Roberta Almeida — Reabilitação Oral e Estética",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dra. Roberta Almeida | Odontologia Integrada em Curitiba",
    description:
      "Desde 2012 cuidando de sorrisos no Capão Raso, Curitiba. Agende sua avaliação pelo WhatsApp.",
    images: [`${siteUrl}/og-image.jpg`],
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    apple: [{ url: "/faviconapple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schemaData = generateClinicSchema();

  return (
    <html lang="pt-BR" className={`${outfit.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-screen font-body bg-[#F4F7F6] text-[#0D1622] dark:bg-[#0D1622] dark:text-[#EBF2F0] antialiased selection:bg-[#6BA89E]/30">
        <ThemeProvider>
          <CustomCursor />
          <SmoothScroll>
            <LayoutShell>{children}</LayoutShell>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
