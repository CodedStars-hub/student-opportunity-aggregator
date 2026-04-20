import type { Metadata } from "next";
import { Inter, Noto_Serif, Public_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const notoSerif = Noto_Serif({ subsets: ["latin"], variable: "--font-headline" });
const publicSans = Public_Sans({ subsets: ["latin"], variable: "--font-label" });

export const metadata: Metadata = {
  title: "Alexandria - The Digital Curator",
  description: "Curating your scholarly legacy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${notoSerif.variable} ${publicSans.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background text-on-background min-h-screen flex flex-col antialiased">
        <Header />
        <main className="flex-grow flex flex-col md:flex-row">
          <Sidebar />
          <div className="flex-grow p-6 md:p-12 lg:p-20 max-w-6xl mx-auto space-y-24">
            {children}
          </div>
        </main>
        <BottomNav />
        <Footer />
      </body>
    </html>
  );
}
