import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MedNexa AI | Intelligent Healthcare",
    template: "%s | MedNexa AI",
  },
  description:
    "MedNexa AI is an intelligent healthcare platform for health education, medical information, personal health tracking and AI-powered health assistance.",
  applicationName: "MedNexa AI",
  keywords: [
    "MedNexa AI",
    "AI healthcare",
    "health education",
    "medical information",
    "health monitoring",
    "Ayanfe Innovation Labs",
  ],
  authors: [
    {
      name: "Ayanfe Innovation Labs Limited",
    },
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MedNexa AI",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#071C24",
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
