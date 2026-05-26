import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Varnam - Where Indian Culture Meets Smart Commerce",
  description: "Varnam is an AI-powered e-commerce platform that helps Indian handicraft artisans, roadside sellers, and local Indian brands bring their products online through a culturally immersive digital experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative">
        {children}
        <AiAssistantWidget />
      </body>
    </html>
  );
}
