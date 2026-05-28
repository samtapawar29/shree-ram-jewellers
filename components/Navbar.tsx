"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-xl border-b border-yellow-500/10">

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-yellow-500">
            Shree Ram
          </h1>

          <p className="text-[10px] md:text-xs tracking-[5px] text-gray-400 mt-1">
            JEWELLERS
          </p>
        </div>

        <div className="hidden md:flex items-center gap-10 text-white">

          <Link href="#home" className="hover:text-yellow-500 transition">
            Home
          </Link>

          <Link href="#collections" className="hover:text-yellow-500 transition">
            Collections
          </Link>

          <Link href="#about" className="hover:text-yellow-500 transition">
            About
          </Link>

          <Link href="#contact" className="hover:text-yellow-500 transition">
            Contact
          </Link>

        </div>

      </div>
    </nav>
  );
}