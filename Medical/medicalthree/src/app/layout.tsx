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
  title: "Bright Kids Pediatric Center - Caring for Children's Health",
  description: "Compassionate pediatric care for infants, children, and adolescents",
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
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
