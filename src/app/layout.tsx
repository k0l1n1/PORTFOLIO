import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";

import { MotionProvider } from "@/components/animations/MotionProvider";
import { assetPath, siteConfig } from "@/config/site";
import "@/styles/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const metadataBase = siteConfig.url ?? undefined;
const ogImage = {
  url: assetPath("/portrait.jpg"),
  width: 1000,
  height: 1333,
  alt: "Portrait of Kolin Biju Kulangara",
};

export const metadata: Metadata = {
  metadataBase,
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    title: siteConfig.title,
    description: siteConfig.ogDescription,
    siteName: siteConfig.name,
    ...(metadataBase ? { images: [ogImage] } : {}),
  },
  twitter: {
    card: "summary",
    title: siteConfig.title,
    description: siteConfig.ogDescription,
    ...(metadataBase ? { images: [ogImage.url] } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang={siteConfig.locale} className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
