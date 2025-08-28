import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "./components/NavBar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bartender Application",
  description: "Prestons Bartender Application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

    <NavBar/>
    <header className="relative w-full h-64">
    <img src="/bartenderAppBackground.jpg" className="absolute inset-0 w-full h-full object-cover blur-sm"/>
    <div>

    </div>



      </header>
      <body>
      
        {children}
      </body>
      <footer>

      </footer>

    </html>
  );
}
