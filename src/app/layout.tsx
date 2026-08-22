import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akarsh Jain",
  description: "Personal website, software projects, and developer utilities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-white text-[#111827] antialiased`}>
        <main className="max-w-[680px] mx-auto px-6 py-16 md:py-24 selection:bg-neutral-200">
          {children}
        </main>
      </body>
    </html>
  );
}
