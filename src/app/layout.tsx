import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ServiceWorkerRegister } from "@/components/ServiceWorkerRegister";
import { OfflineIndicator } from "@/components/OfflineIndicator";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Roadmap Network Engineer",
  description:
    "Kamus pribadi networking: 33 materi + quiz, 142 istilah, 18 video, dan roadmap 12 bulan dari nol sampai pro.",
  applicationName: "NE Journey",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "NE Journey",
  },
};

export const viewport: Viewport = {
  themeColor: "#059669",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <OfflineIndicator />
        {children}
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
