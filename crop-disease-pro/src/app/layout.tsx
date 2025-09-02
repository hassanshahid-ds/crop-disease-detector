"use client";

import Link from "next/link";
import Image from "next/image";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* 🔹 Navbar */}
        <nav className="bg-gradient-to-r from-green-700 to-green-500 text-white px-6 py-3 shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <Image
                src="/logo.png"
                alt="InteliwareTech"
                width={36}
                height={36}
                className="rounded-full shadow-md"
              />
              <span className="font-extrabold text-xl tracking-wide">
                InteliwareTech
              </span>
            </div>

            {/* Links */}
            <div className="hidden md:flex space-x-6 font-medium text-sm">
              <Link href="/" className="hover:text-yellow-300 transition-colors">
                Home
              </Link>
              <Link
                href="/predict"
                className="hover:text-yellow-300 transition-colors"
              >
                Predict
              </Link>
              <Link
                href="/description"
                className="hover:text-yellow-300 transition-colors"
              >
                Description
              </Link>
            </div>
          </div>
        </nav>

        {/* 🔹 Page Content */}
        <main className="min-h-screen">{children}</main>

        {/* 🔹 Footer */}
        <footer className="bg-green-700 text-white text-center py-3">
          <p className="text-xs">
            © {new Date().getFullYear()} InteliwareTech — All Rights Reserved
          </p>
        </footer>
      </body>
    </html>
  );
}
