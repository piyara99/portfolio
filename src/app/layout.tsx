import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Piyara Morawakaarachchi — Software Engineer & AI Researcher",
  description: "Portfolio of Piyara Morawakaarachchi, Software Engineer specialising in AI/ML, backend systems and healthcare technology.",
  keywords: ["Software Engineer", "AI Engineer", "Machine Learning", "Sri Lanka", "NSCLC", "Healthcare AI"],
  authors: [{ name: "Piyara Morawakaarachchi" }],
  openGraph: {
    title: "Piyara Morawakaarachchi",
    description: "Software Engineer & AI Researcher",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}