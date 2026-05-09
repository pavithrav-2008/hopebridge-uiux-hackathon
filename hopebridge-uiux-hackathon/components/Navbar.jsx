"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="w-full border-b border-gray-200 bg-white sticky top-0 z-50">

      <div className="flex items-center justify-between px-8 py-5">

        {/* LOGO */}
        <Link href="/">
          <h1 className="text-2xl font-bold text-emerald-600 cursor-pointer">
            HopeBridge
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex gap-8 font-medium">

          <Link
            href="/"
            className={pathname === "/" ? "text-emerald-600" : "text-gray-700"}
          >
            Home
          </Link>

          <Link
            href="/programs"
            className={pathname === "/programs" ? "text-emerald-600" : "text-gray-700"}
          >
            Programs
          </Link>

          <Link
            href="/about"
            className={pathname === "/about" ? "text-emerald-600" : "text-gray-700"}
          >
            About
          </Link>

          <Link
            href="/donate"
            className={pathname === "/donate" ? "text-emerald-600" : "text-gray-700"}
          >
            Donate
          </Link>

        </div>

        {/* DESKTOP BUTTON */}
        <Link href="/donate" className="hidden md:block">
          <button className="bg-emerald-600 text-white px-5 py-2 rounded-full hover:bg-emerald-700 transition">
            Donate
          </button>
        </Link>

        {/* MOBILE ICON */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden flex flex-col gap-6 px-8 pb-8 font-medium bg-white">

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className={pathname === "/" ? "text-emerald-600" : "text-gray-700"}
          >
            Home
          </Link>

          <Link
            href="/programs"
            onClick={() => setMenuOpen(false)}
            className={pathname === "/programs" ? "text-emerald-600" : "text-gray-700"}
          >
            Programs
          </Link>

          <Link
            href="/about"
            onClick={() => setMenuOpen(false)}
            className={pathname === "/about" ? "text-emerald-600" : "text-gray-700"}
          >
            About
          </Link>

          <Link
            href="/donate"
            onClick={() => setMenuOpen(false)}
            className={pathname === "/donate" ? "text-emerald-600" : "text-gray-700"}
          >
            Donate
          </Link>

          <Link href="/donate">
            <button className="bg-emerald-600 text-white px-5 py-3 rounded-full hover:bg-emerald-700 transition">
              Donate Now
            </button>
          </Link>

        </div>
      )}

    </nav>
  );
}