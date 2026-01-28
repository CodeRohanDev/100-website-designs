import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const lora = Lora({
  weight: ['400', '500', '600', '700'],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "EcoVoyage - Sustainable Travel Experiences",
  description: "Eco-friendly travel that protects our planet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={lora.className}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
