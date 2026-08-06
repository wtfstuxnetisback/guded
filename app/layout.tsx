import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import { Footer } from "@/src/components/layout/Footer";
import { Header } from "@/src/components/layout/Header";
import { siteConfig } from "@/src/data/site-config";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: siteConfig.primaryColor,
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  const baseUrl = host ? new URL(`${protocol}://${host}`) : new URL(siteConfig.siteUrl);

  return {
    metadataBase: baseUrl,
    title: {
      default: "Guded.Up | Experiências imersivas e tour 360",
      template: "%s | Guded.Up",
    },
    description: siteConfig.description,
    applicationName: "Guded.Up",
    authors: [{ name: "Guded.Up" }],
    creator: "Guded.Up",
    publisher: "Guded.Up",
    icons: {
      icon: "/brand/guded-up-symbol.jpeg",
      shortcut: "/brand/guded-up-symbol.jpeg",
    },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Guded.Up",
      title: "Guded.Up | Experiências imersivas e tour 360",
      description: siteConfig.description,
      images: [
        {
          url: new URL("/og.png", baseUrl).toString(),
          width: 1200,
          height: 630,
          alt: "Guded.Up - experiências imersivas, tour 360 e presença digital",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "Guded.Up | Experiências imersivas e tour 360",
      description: siteConfig.description,
      images: [new URL("/og.png", baseUrl).toString()],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${geistMono.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
