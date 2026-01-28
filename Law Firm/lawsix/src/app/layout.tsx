import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const roboto = Roboto({
  weight: ['400', '500', '700', '900'],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Victory Legal - Personal Injury Attorneys | We Win",
  description: "Aggressive personal injury lawyers fighting for maximum compensation. No fees unless we win.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
