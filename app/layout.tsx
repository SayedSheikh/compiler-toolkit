import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Compiler Design Toolkit",
  description: "A project on compiler design",
  generator: "Next.js",
  openGraph: {
    title: "Compiler Design Toolkit",
    description: "A project on compiler design",
    url: "https://compiler-design-toolkit.surge.sh",
    siteName: "Compiler Design Toolkit",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
