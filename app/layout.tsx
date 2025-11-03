import { Inter } from "next/font/google";
import "./globals.css";
import React from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Luis Mickholi", 
  description: "Portfolio Luis Mickholi",
};

export default function RootLayout({ children, }: { children: React.ReactNode; }) {
  return (
    <html lang="id" className="scroll-smooth">
      {/* Menggunakan bg-slate-900 sebagai background utama */}
      <body className={`${inter.className} bg-slate-900 text-white`}>
        {children}
      </body>
    </html>
  );
}