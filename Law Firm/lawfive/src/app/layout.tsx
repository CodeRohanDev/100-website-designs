import type { Metadata } from "next";
import { Merriweather } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const merriweather = Merriweather({
  weight: ['300', '400', '700', '900'],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Legacy & Trust Estate Planning - Protecting Your Legacy",
  description: "Experienced estate planning attorneys helping families preserve wealth and plan for the future",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={merriweather.className}>
        <Navigation />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
