import type { Metadata } from "next";
import { Lora, Open_Sans } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const lora = Lora({
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"],
  variable: '--font-lora'
});

const openSans = Open_Sans({
  weight: ['300', '400', '600'],
  subsets: ["latin"],
  variable: '--font-opensans'
});

export const metadata: Metadata = {
  title: "Natural Frames - Authentic Photography",
  description: "Capturing life's natural moments with warmth and authenticity",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lora.variable} ${openSans.variable} font-sans`}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
