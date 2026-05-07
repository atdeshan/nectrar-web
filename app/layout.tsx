import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOCTRA — Wear the Night",
  description:
    "A wardrobe for the in-between hours. Designed in Lisbon. Made in small numbers.",
  openGraph: {
    title: "NOCTRA — Wear the Night",
    description: "A wardrobe for the in-between hours.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="font-sans bg-bg text-fg antialiased">{children}</body>
    </html>
  );
}
