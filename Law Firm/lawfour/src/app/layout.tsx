import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const nunito = Nunito({
  weight: ['400', '600', '700', '800'],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "New Horizons Immigration Law - Your Path to the American Dream",
  description: "Compassionate immigration attorneys helping families achieve their dreams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={nunito.className}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
