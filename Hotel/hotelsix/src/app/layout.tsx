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
  title: "The Heritage Manor - Historic Boutique Hotel in Boston",
  description: "Experience timeless elegance at The Heritage Manor, Boston's premier historic boutique hotel",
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
        <main>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
