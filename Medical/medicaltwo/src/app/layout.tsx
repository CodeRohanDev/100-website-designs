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
  title: "HeartCare Cardiology - Advanced Heart & Cardiovascular Care",
  description: "Leading cardiology center specializing in heart disease prevention, diagnosis, and treatment",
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
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
