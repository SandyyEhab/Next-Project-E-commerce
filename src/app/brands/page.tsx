"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

type Brand = {
  _id?: string;
  id?: string | number;
  name: string;
  image?: string | null;
  slug?: string;
};

export default function BrandsPage() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(24);
  const [query, setQuery] = useState("");
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setBrands([]);
    setPage(1);
    fetchBrands(1, query, true);
  }, [query]);

  async function fetchBrands(p = 1, q = "", replace = false) {
    try {
      setLoading(true);
      setError(null);
      const url = new URL("https://ecommerce.routemisr.com/api/v1/brands");
      url.searchParams.set("limit", String(limit));
      url.searchParams.set("page", String(p));
      if (q) url.searchParams.set("keyword", q);

      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`Failed to fetch (${res.status})`);
      const data = await res.json();

      const incoming: Brand[] = Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
        ? data
        : data?.brands || [];

      setBrands((prev) => (replace ? incoming : [...prev, ...incoming]));

      if (incoming.length < limit) setHasMore(false);
      else setHasMore(true);

      setPage(p);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Error occurred");
    } finally {
      setLoading(false);
    }
  }

  function loadMore() {
    if (loading || !hasMore) return;
    const next = page + 1;
    fetchBrands(next, query, false);
  }

  return (
    <div className="max-w-7xl mx-auto p-4">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Brands</h1>
          <p className="text-sm text-gray-500">Choose the brand</p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <label htmlFor="search" className="sr-only">Search for a brand</label>
          <input
            id="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand..."
            className="w-full sm:w-64 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-offset-1"
          />

          <button
            onClick={() => { setQuery(""); }}
            className="hidden sm:inline-block px-3 py-2 border rounded-lg"
            title="Clear the search"
          >
            Clear
          </button>
        </div>
      </header>

      {error && (
        <div className="mb-4 text-red-600">{error}</div>
      )}

      <main>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {brands.length === 0 && !loading && (
            <div className="col-span-full text-center py-12 text-gray-500">
              No brands to display
            </div>
          )}

          {brands.map((b) => (
            <BrandCard key={b._id ?? b.id} brand={b} />
          ))}

          {loading && Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse p-3 bg-white rounded-lg border">
              <div className="h-20 w-full bg-gray-200 rounded mb-2" />
              <div className="h-3 bg-gray-200 rounded w-3/4 mx-auto" />
            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          {hasMore ? (
            <button
              onClick={loadMore}
              disabled={loading}
              className="px-4 py-2 rounded-lg border hover:shadow"
            >
              {loading ? "Loading..." : "Load more"}
            </button>
          ) : (
            brands.length > 0 && <div className="text-gray-500">No more brands</div>
          )}
        </div>
      </main>

      <footer className="mt-8 text-xs text-gray-400">
        Data source: ecommerce.routemisr.com
      </footer>
    </div>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const id = brand._id ?? brand.id ?? brand.slug ?? brand.name;
  const image = brand.image || null;

  return (
    <Link
      href={`/products?brand=${encodeURIComponent(String(id))}`}
      className="block p-3 bg-white rounded-lg border hover:shadow transition"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-20 w-20 flex items-center justify-center bg-gray-50 rounded overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={brand.name}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <div className="text-sm text-gray-400">No image</div>
          )}
        </div>

        <div className="text-center">
          <h3 className="text-sm font-medium">{brand.name}</h3>
        </div>
      </div>
    </Link>
  );
}
