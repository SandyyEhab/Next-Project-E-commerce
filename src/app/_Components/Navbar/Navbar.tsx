"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getMyUserToken } from "@/utils/utils";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const [numOfItems, setNumOfItems] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  async function fetchCartCount() {
    try {
      const token = await getMyUserToken();
      if (!token) return;
      const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
          token: token as string,
        },
      });

      const final = await res.json();
      setNumOfItems(final.numOfCartItems || 0);
    } catch (error) {
      console.error("Error fetching cart count:", error);
    }
  }

  useEffect(() => {
    fetchCartCount();
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          MyShop
        </Link>

        {/* Links - Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
          <Link href="/brands" className="hover:text-blue-600">
            Brands
          </Link>
          <Link href="/categories" className="hover:text-blue-600">
            Categories
          </Link>
        </div>

        {/* Cart + Auth */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link href="/cart" className="relative">
            <span className="text-2xl">🛒</span>
            {numOfItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {numOfItems}
              </span>
            )}
          </Link>

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <button
              onClick={() => signOut()}
              className="hidden md:block bg-red-600 text-white px-3 py-1 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          ) : (
            <div className="hidden md:flex gap-2">
              <Link
                href="/login"
                className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700"
              >
                Register
              </Link>
            </div>
          )}

          {/* Burger Icon - Mobile */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-100 shadow-inner p-4 space-y-4">
          <Link
            href="/"
            className="block hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/products"
            className="block hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            href="/brands"
            className="block hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Brands
          </Link>
          <Link
            href="/categories"
            className="block hover:text-blue-600"
            onClick={() => setMenuOpen(false)}
          >
            Categories
          </Link>

          {isAuthenticated ? (
            <button
              onClick={() => {
                signOut();
                setMenuOpen(false);
              }}
              className="block w-full bg-red-600 text-white px-3 py-2 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/login"
                className="block bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/register"
                className="block bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700"
                onClick={() => setMenuOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
