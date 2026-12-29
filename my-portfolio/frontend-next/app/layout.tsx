import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import ScrollProgress from "@/components/ScrollProgress";
import "./theme.css";
import "./palette.css";
import SiteMotion from "@/components/SiteMotion";

export const metadata: Metadata = { icons: { icon: "/documents/Portfolio_Icon.png" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700&family=Source+Sans+3:wght@400;600&display=swap" />
        <SiteMotion />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
