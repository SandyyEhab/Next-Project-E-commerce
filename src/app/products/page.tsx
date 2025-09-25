import React from "react";
import ProductCard from "../_Components/ProductCard/ProductCard";
import { Star } from "lucide-react";

async function getProducts() {
  const res = await fetch("https://ecommerce.routemisr.com/api/v1/products", {
    cache: "no-store", 
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data.data;
}

export default async function ProductsPage() {
  const allProducts = await getProducts();

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">
        All Products
      </h1>

      {allProducts && allProducts.length > 0 ? (
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {allProducts.map((product: any) => (
            <div
              key={product.id}
              className="transform transition-all duration-300 hover:-translate-y-2 hover:shadow-xl rounded-xl"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-12 text-lg">
          No products available right now.
        </p>
      )}
    </section>
  );
}
