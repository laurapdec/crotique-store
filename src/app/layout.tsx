import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { CurrencyProvider } from "./components/CurrencyToggle";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crotique Store | Afrocentric Crochet Lifestyle",
  description:
    "Handcrafted Afrocentric crochet fashion made to order. Unique pieces celebrating African heritage, shipped worldwide. 10-30 days creation time.",
  keywords: [
    "crochet",
    "Afrocentric",
    "handmade",
    "fashion",
    "crochet clothing",
    "African fashion",
    "made to order",
  ],
  openGraph: {
    title: "Crotique Store | Afrocentric Crochet Lifestyle",
    description:
      "Handcrafted Afrocentric crochet fashion made to order. Shipped worldwide.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <CurrencyProvider>{children}</CurrencyProvider>
      </body>
    </html>
  );
}
