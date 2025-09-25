"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      alert("Please enter a valid email.");
      return;
    }

    setSending(true);
    try {
      await new Promise((res) => setTimeout(res, 900));
      alert("✅ Subscribed! Thank you.");
      setEmail("");
    } catch {
      alert("❌ Subscription failed, try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <footer className="bg-white border-t mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="text-2xl font-bold text-blue-600">
              MyShop
            </Link>
            <p className="mt-3 text-gray-600 text-sm">
              Handpicked products, honest prices — discover and enjoy shopping.
            </p>

            <div className="flex items-center gap-3 mt-4">
              <a
                href="#"
                aria-label="facebook"
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.12 8.44 9.92v-7.02H7.9v-2.9h2.54V9.8c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.76-1.61 1.54v1.84h2.75l-.44 2.9h-2.31V22c4.78-.8 8.44-4.93 8.44-9.93z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="instagram"
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.3A4.7 4.7 0 1 0 16.7 13 4.7 4.7 0 0 0 12 8.3zm6.5-.9a1.1 1.1 0 1 0 1.1 1.1 1.1 1.1 0 0 0-1.1-1.1zM12 10.6A1.4 1.4 0 1 1 10.6 12 1.4 1.4 0 0 1 12 10.6z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="twitter"
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 5.92c-.66.29-1.36.49-2.09.58a3.62 3.62 0 0 0 1.59-1.99 7.2 7.2 0 0 1-2.3.88A3.6 3.6 0 0 0 11.4 9.4v.46A10.28 10.28 0 0 1 3 4.9a3.6 3.6 0 0 0 1.12 4.8c-.55 0-1.08-.17-1.54-.42v.04a3.6 3.6 0 0 0 2.89 3.53c-.42.12-.87.18-1.33.18-.33 0-.66-.03-.98-.09a3.6 3.6 0 0 0 3.36 2.5A7.22 7.22 0 0 1 2 19.54a10.2 10.2 0 0 0 5.52 1.62c6.62 0 10.25-5.49 10.25-10.25v-.47A7.34 7.34 0 0 0 22 5.92z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Quick Links</h4>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-600">Home</Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-blue-600">Products</Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-blue-600">Brands</Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-blue-600">Categories</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Support</h4>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li>
                <Link href="/faq" className="hover:text-blue-600">FAQ</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-600">Contact Us</Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-blue-600">Shipping & Returns</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-600">Terms & Privacy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Newsletter</h4>
            <p className="text-gray-600 text-sm mb-3">Get updates, offers and new products.</p>

            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
                aria-label="Email for newsletter"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-60"
                disabled={sending}
              >
                {sending ? "Sending..." : "Subscribe"}
              </button>
            </form>

            <p className="text-xs text-gray-400 mt-3">
              By subscribing you agree to our <Link href="/terms" className="underline">terms</Link>.
            </p>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
          <p>© {new Date().getFullYear()} MyShop. All rights reserved.</p>

          <div className="flex items-center gap-4 mt-3 md:mt-0">
            <Link href="/privacy" className="hover:text-blue-600">Privacy</Link>
            <Link href="/cookies" className="hover:text-blue-600">Cookies</Link>
            <Link href="/sitemap" className="hover:text-blue-600">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
