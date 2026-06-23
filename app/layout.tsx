import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jatin Kumar | Software Developer & CS Student Portfolio",
  description: "Futuristic, premium personal portfolio showcasing projects, experience, skills, and certifications of Jatin Kumar, Software Developer and Computer Science student.",
  keywords: ["Jatin Kumar", "Software Developer", "Computer Science Student", "Portfolio", "C++", "Java", "Next.js", "Full Stack"],
  authors: [{ name: "Jatin Kumar" }],
  openGraph: {
    title: "Jatin Kumar | Software Developer Portfolio",
    description: "Visually breathtaking, highly interactive portfolio of Jatin Kumar.",
    type: "website",
    locale: "en_US",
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
        className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-screen bg-background text-foreground antialiased flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
