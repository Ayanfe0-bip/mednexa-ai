import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MedNexa AI | Intelligent Healthcare",
    template: "%s | MedNexa AI",
  },

  description:
    "MedNexa AI is an intelligent healthcare platform for medical education, health information, personal health tracking and AI-powered health assistance.",

  applicationName: "MedNexa AI",

  keywords: [
    "MedNexa AI",
    "AI healthcare",
    "medical AI",
    "health education",
    "medical information",
    "health monitoring",
    "pregnancy health",
    "Ayanfe Innovation Labs",
  ],

  authors: [
    {
      name: "Ayanfe Innovation Labs Limited",
    },
  ],

  creator: "Ayanfe Innovation Labs Limited",
  publisher: "Ayanfe Innovation Labs Limited",

  manifest: "/manifest.json",

  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },

  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MedNexa AI",
  },

  robots: {
    index: true,
    follow: true,
  },

  category: "health",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07191f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
