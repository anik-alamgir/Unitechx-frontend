import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import FloatingCTA from "@/components/ui/FloatingCTA";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "UNITECH — Premium Software Development Company",
  description:
    "UNITECH builds premium software products — web, mobile, AI, and cloud solutions for ambitious companies.",
  metadataBase: new URL("https://unitech.example.com"),
  openGraph: {
    title: "UNITECH — Premium Software Development Company",
    description: "Premium software solutions for ambitious companies.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans bg-bg text-text-primary antialiased">
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
        <FloatingCTA />
      </body>
    </html>
  );
}
