import type { Metadata, Viewport } from "next";
import { withBasePath } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ibrahem Muhammed — Technical & Production Manager",
  description:
    "From concept to reality. Technical & Production Manager and Advertising & BTL Expert turning creative visions into engineered realities.",
  keywords: [
    "Ibrahem Muhammed",
    "Technical Production Manager",
    "BTL Expert",
    "Exhibition Design",
    "Architectural Shop Drawings",
    "Cairo",
  ],
  authors: [{ name: "Ibrahem Muhammed" }],
  icons: {
    icon: [{ url: withBasePath("/favicon.svg"), type: "image/svg+xml" }],
    shortcut: withBasePath("/favicon.svg"),
  },
  openGraph: {
    title: "Ibrahem Muhammed — From Concept to Reality",
    description:
      "Technical & Production Manager | Advertising & BTL Expert. Cairo, Egypt.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
