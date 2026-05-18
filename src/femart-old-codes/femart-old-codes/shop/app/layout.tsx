import type { Metadata } from "next";
import "./globals.css";
import { QueryProvider } from "@/lib/query-provider";
import { ShopBootstrap } from "@/components/shop-bootstrap";

export const metadata: Metadata = {
  title: "Femart | Your Fashion Marketplace",
  description:
    "Discover the latest fashion trends, accessories, jewelry, and beauty products at unbeatable prices. Shop now at Femart.",
  keywords: ["fashion", "ecommerce", "clothing", "accessories", "beauty", "marketplace"],
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <QueryProvider>
          <ShopBootstrap>
            {children}
          </ShopBootstrap>
        </QueryProvider>
      </body>
    </html>
  );
}
