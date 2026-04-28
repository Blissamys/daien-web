import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BuyNowBar from "@/components/buy-now-bar";
import GDPRConsent from "@/components/gdpr-consent";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  title: "Daneenon Portable Bed Bath Machine",
  description:
    "Portable bedside hygiene support system with warm water comfort, waterproof design, and no need to leave bed."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`}>
        <BuyNowBar />
        <main className="pt-20">{children}</main>
        <GDPRConsent />
      </body>
    </html>
  );
}
