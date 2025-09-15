import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gbewa - Fast Food Delivery App | Bring It Here",
  description: "Experience the fastest food delivery in your city with Gbewa. Fresh meals from your favorite restaurants delivered to your doorstep in 30 minutes or less.",
  keywords: ["food delivery", "restaurant", "fast delivery", "gbewa", "online ordering"],
  authors: [{ name: "Gbewa Team" }],
  creator: "Gbewa",
  publisher: "Gbewa",
  openGraph: {
    title: "Gbewa - Fast Food Delivery App",
    description: "Experience the fastest food delivery in your city with Gbewa. Fresh meals from your favorite restaurants delivered to your doorstep in 30 minutes or less.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/GbeWa.png", // Replace with your actual OG image path
        width: 1200,
        height: 1200,
        alt: "Gbewa - Fast Food Delivery App",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gbewa - Fast Food Delivery App",
    description: "Experience the fastest food delivery in your Ilorin with Gbewa. Fresh meals from your favorite restaurants delivered to your doorstep in 30 minutes or less.",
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
        <link rel="icon" href="/images/GbeWa.png" type="image/png" sizes="any" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
