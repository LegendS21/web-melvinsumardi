import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Melvin Sumardi — Full Stack Developer (React · Node · Go)",
  description:
    "Portfolio of Melvin Sumardi — Full Stack Developer at PT LAPI Laboratories. React, Next.js, Node.js, Express, Sequelize, Golang, PostgreSQL, MSSQL. Builder of enterprise validation & training systems.",
  keywords: [
    "Melvin Sumardi",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Next.js",
    "Golang",
    "PT LAPI Laboratories",
    "Hacktiv8",
    "Software Engineer Indonesia",
  ],
  authors: [{ name: "Melvin Sumardi" }],
  creator: "Melvin Sumardi",
  openGraph: {
    title: "Melvin Sumardi — Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Node.js, and Golang. Building enterprise-grade validation and training systems at PT LAPI Laboratories.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melvin Sumardi — Full Stack Developer",
    description:
      "Full Stack Developer specializing in React, Node.js, and Golang.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#070b18] text-slate-200 selection:bg-cyan-400/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
