import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Femart – Shop Online in Bangladesh | Best Deals & Offers",
  description: "Shop the best deals on fashion, electronics, beauty, home & more. Fast delivery across Bangladesh with guaranteed savings.",
  keywords: "online shopping, Bangladesh, fashion, electronics, deals",
  openGraph: {
    title: "Femart – Shop Online in Bangladesh",
    description: "Best deals on fashion, electronics, beauty & more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
