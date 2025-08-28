"use client"

import { useEffect, useState } from "react";
import Link from "next/link";

export default function NavBar(){

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const isScrolled = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", isScrolled);

        return () => window.removeEventListener("scroll", isScrolled);
    }, []);

    return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
        scrolled ? "bg-gray-900 text-white shadow-md" : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        
        <div className="text-lg font-bold">Prestons Bartender App</div>

        
        <div className="space-x-6">
          <Link href="/" className="hover:text-yellow-400">Home</Link>
        
          <Link href="/orders" className="hover:text-yellow-400">View Order Queue</Link>
        </div>
      </div>
    </nav>
  );
}