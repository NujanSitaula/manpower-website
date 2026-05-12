import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import NextTopLoader from "nextjs-toploader";
import { getSiteUrl } from "@/lib/seo";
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
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "HR International Nepal",
    template: "%s | HR International Nepal",
  },
  description: "Recruitment and manpower services platform",
  applicationName: "HR International Nepal",
  keywords: ["manpower", "recruitment", "jobs", "foreign employment", "Nepal"],
  robots: {
    index: true,
    follow: true,
  },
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
      <body className="min-h-full flex flex-col">
        <NextTopLoader
          color="#1f4f9f"
          height={3}
          showSpinner={false}
          shadow="0 0 8px rgba(31, 79, 159, 0.45)"
          zIndex={99999}
        />
        {children}
      </body>
    </html>
  );
}
