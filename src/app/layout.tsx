import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/Cursor";
import NeuralBackground from "@/components/NeuralBackground";
import NavBar from "@/components/NavBar";
import VisitorTracker from "@/components/VisitorTracker";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Karan Mishra | Founder & Tech Lead",
  description: "Futuristic AI/ML Developer Portfolio of Karan Mishra. Stepping inside a neural network where ideas spark, connect, and evolve.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} antialiased selection:bg-cyan-500/30 font-sans tracking-wide leading-relaxed`}>
        <VisitorTracker />
        <Cursor />
        <NeuralBackground />
        <NavBar />
        <main className="relative z-10 w-full overflow-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
