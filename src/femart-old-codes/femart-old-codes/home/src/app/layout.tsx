import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Femart| Where Women Build, Create & Inspire",
  description:
    "A curated marketplace celebrating female artisans. Discover handcrafted goods, connect directly with creators via WhatsApp, and support women-led businesses worldwide.",
  keywords: ["women entrepreneurs", "handmade", "artisan marketplace", "female founders", "curated shops"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`h-full ${inter.variable} ${playfair.variable}`}>
      <body className="h-full overflow-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
