import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akarsh Jain — Software Engineer & Builder",
  description:
    "Personal website, open-source projects, custom keyboard builds, and developer utilities by Akarsh Jain.",
  keywords: [
    "Akarsh Jain",
    "Software Engineer",
    "Rust",
    "Next.js",
    "SST",
    "DEFX",
    "Bengaluru",
    "Custom Keyboards",
    "ZMK",
  ],
  authors: [{ name: "Akarsh Jain", url: "https://github.com/akarsh1995" }],
  openGraph: {
    title: "Akarsh Jain — Software Engineer & Builder",
    description:
      "Personal website, open-source projects, and developer utilities by Akarsh Jain.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans bg-[#090d16] text-slate-100 antialiased min-h-screen selection:bg-sky-500/30 selection:text-sky-200`}
      >
        <div className="relative min-h-screen overflow-hidden">
          {/* Subtle Ambient Background Glows */}
          <div className="pointer-events-none fixed inset-0 -z-10 flex items-center justify-center overflow-hidden">
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-gradient-to-tr from-sky-600/15 to-indigo-600/15 blur-[120px]" />
            <div className="absolute top-[40%] right-[-10%] h-[400px] w-[500px] rounded-full bg-purple-600/10 blur-[130px]" />
            <div className="absolute bottom-[-10%] left-[-10%] h-[450px] w-[550px] rounded-full bg-cyan-600/10 blur-[140px]" />
          </div>

          <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">{children}</main>
        </div>
      </body>
    </html>
  );
}
