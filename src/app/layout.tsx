import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LCU GradeHub | Lead City University",
  description:
    "LCU GradeHub helps students track CGPA, manage courses, schedules and targets securely.",
  keywords: [
    "LCU GradeHub",
    "Lead City University",
    "CGPA Calculator",
    "GPA Tracker",
    "Academic Scheduler",
    "Student Portal",
  ],
  authors: [{ name: "Lead City University" }],
  icons: {
    icon: "/lcu-logo.png",
  },
  openGraph: {
    title: "LCU GradeHub",
    description:
      "Track your CGPA and manage your academic schedule at Lead City University",
    url: "https://lcu.edu.ng",
    siteName: "LCU GradeHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LCU GradeHub",
    description:
      "Secure CGPA tracking and scheduler for Lead City University students",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}
