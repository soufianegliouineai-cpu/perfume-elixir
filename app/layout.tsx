import type { Metadata } from "next";
import "./globals.css";

export const metadata = {
  title: "Perfume Elixir — Viral Summer Mixes & Calculator",
  description: "55+ viral 3-oil summer perfume mixes with batch calculator, social media references, and source links",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 antialiased min-h-screen">{children}</body>
    </html>
  );
}
