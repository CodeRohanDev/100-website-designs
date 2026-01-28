import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const montserrat = Montserrat({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Alpine Summit Lodge - Luxury Mountain Resort in Aspen",
  description: "Experience mountain luxury at Alpine Summit Lodge, Aspen's premier ski resort destination",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <Navigation />
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
