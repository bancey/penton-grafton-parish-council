import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Penton Grafton Parish Council",
  description: "Welcome to Penton Grafton Parish Council - serving the communities of Penton Mewsey, Penton Grafton, and Weyhill in Hampshire.",
  keywords: ["parish council", "Penton Grafton", "Penton Mewsey", "Weyhill", "Hampshire", "local government"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
