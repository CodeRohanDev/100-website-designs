import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const orbitron = Orbitron({
  weight: ['400', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: '--font-orbitron'
});

const rajdhani = Rajdhani({
  weight: ['400', '600', '700'],
  subsets: ["latin"],
  variable: '--font-rajdhani'
});

export const metadata: Metadata = {
  title: "CyberArt - Futuristic Portfolio",
  description: "Digital art from the future",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${orbitron.variable} ${rajdhani.variable} font-sans bg-black`}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
