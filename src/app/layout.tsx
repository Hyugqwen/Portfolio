import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { Navbar } from "@/components/organisms/Navbar";
import { Footer } from "@/components/organisms/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Eugene Jack Velasco | Front End Developer",
  description: "Portfolio of Eugene Jack Velasco, a Front End Developer and Information Technology student.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans selection:bg-primary/30 selection:text-primary-dark dark:selection:text-primary">
        <Navbar />
        
        <main className="flex-1 w-full flex flex-col">
          {children}
        </main>
        
        <Footer />
      </body>
    </html>
  );
}
