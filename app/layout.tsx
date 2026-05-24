import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corevix Marketing | Attention Into Revenue",
  description:
    "A premium digital marketing agency building brand strategy, paid ads, social campaigns, and conversion-focused websites."
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#08090b"
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
