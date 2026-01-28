import type { Metadata } from "next";
import { Playfair_Display, Lora } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  weight: ['400', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: '--font-playfair'
});

const lora = Lora({
  weight: ['400', '600', '700'],
  subsets: ["latin"],
  variable: '--font-lora'
});

export const metadata: Metadata = {
  title: "Vintage Arts - Classic Portfolio",
  description: "Timeless art with a nostalgic touch",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lora.variable} font-serif`}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
