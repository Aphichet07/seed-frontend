import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SEEDS — Verified University Showcase & Micro-Funding Platform",
  description:
    "Discover verified university startups before the market does. Inspect real prototypes and back high-potential student founders starting at just 20 THB.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,300..700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/gh/lazywasabi/thai-web-fonts@7/fonts/LINESeedSansTH/LINESeedSansTH.css"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[var(--color-primary)] text-[var(--color-secondary)] antialiased">
        {children}
      </body>
    </html>
  );
}
