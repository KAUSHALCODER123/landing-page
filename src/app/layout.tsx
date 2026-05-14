import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NexusAI - Build Smarter AI Workflows",
  description: "Automate operations, analyze data, and deploy intelligent systems faster with our next-generation AI platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} antialiased dark`}
    >
      <body className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 selection:text-primary-foreground">{children}</body>
    </html>
  );
}
