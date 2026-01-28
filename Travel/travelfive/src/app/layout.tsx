import type { Metadata } from "next";
import { Crimson_Text } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const crimson = Crimson_Text({
  weight: ['400', '600', '700'],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Heritage Routes - Cultural & Historical Travel",
  description: "Discover the world's cultural treasures and historical wonders",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={crimson.className}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
