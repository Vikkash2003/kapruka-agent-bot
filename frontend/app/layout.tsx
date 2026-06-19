// app/layout.tsx
import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";
import { ChatProvider } from "@/context/ChatContext";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naina — Kapruka Shopping Agent",
  description:
    "Your AI-powered shopping companion for Kapruka. Find products, track orders, and shop in English, Sinhala, or Singlish.",
  keywords: ["Kapruka", "shopping", "AI agent", "Sri Lanka", "Naina"],
  openGraph: {
    title: "Naina — Kapruka Shopping Agent",
    description: "Your Kapruka shopping buddy powered by AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${inter.variable}`}
      style={{ height: "100%", overflow: "hidden" }}
    >
      <body
        style={{
          height: "100dvh",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          background: "var(--color-bg-base)",
        }}
      >
        <ChatProvider>{children}</ChatProvider>
      </body>
    </html>
  );
}
