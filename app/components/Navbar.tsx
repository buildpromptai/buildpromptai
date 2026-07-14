"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-white/80 dark:bg-gray-900/80 border-b border-gray-200 dark:border-gray-700">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-blue-600">
          🚀 BuildPrompt AI
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">

          <Link href="/" className="hover:text-blue-600 transition">
            🏠 Home
          </Link>

          <Link href="/generator" className="hover:text-blue-600 transition">
            🤖 Generator
          </Link>

          <Link href="/history" className="hover:text-blue-600 transition">
            📜 History
          </Link>

          <Link href="/dashboard" className="hover:text-blue-600 transition">
            📊 Dashboard
          </Link>

          <Link href="/favorites" className="hover:text-blue-600 transition">
            ❤️ Favorites
          </Link>

          <Link href="/about" className="hover:text-blue-600 transition">
            ℹ️ About
          </Link>

          <Link href="/contact" className="hover:text-blue-600 transition">
            📞 Contact
          </Link>

          {mounted && (
            <button
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition"
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          )}

        </div>


        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>


      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t dark:border-gray-700">

          <div className="flex flex-col p-4 gap-4">

            <Link href="/" onClick={() => setMenuOpen(false)}>
              🏠 Home
            </Link>

            <Link href="/generator" onClick={() => setMenuOpen(false)}>
              🤖 Generator
            </Link>

            <Link href="/history" onClick={() => setMenuOpen(false)}>
              📜 History
            </Link>

            <Link href="/dashboard" onClick={() => setMenuOpen(false)}>
              📊 Dashboard
            </Link>

            <Link href="/favorites" onClick={() => setMenuOpen(false)}>
              ❤️ Favorites
            </Link>

            <Link href="/about" onClick={() => setMenuOpen(false)}>
              ℹ️ About
            </Link>

            <Link href="/contact" onClick={() => setMenuOpen(false)}>
              📞 Contact
            </Link>


            {mounted && (
              <button
                onClick={() =>
                  setTheme(theme === "dark" ? "light" : "dark")
                }
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg"
              >
                {theme === "dark"
                  ? "☀️ Light Mode"
                  : "🌙 Dark Mode"}
              </button>
            )}

          </div>

        </div>
      )}

    </header>
  );
}