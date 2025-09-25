'use client';

import React, { useEffect, useState } from "react";
import { getMyUserToken } from "@/utils/utils";
import { useWish } from "..//_Components/wishcontext/wishContext";

interface Product {
  id: string;
  name: string;
  price?: number;
  imageCover?: string;
}

export default function WishListPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const { setNumOfWishItems } = useWish();

  async function fetchWishList() {
    const token = await getMyUserToken();
    if (!token) return;

    const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
      headers: { token: token as string },
      cache: 'no-store',
    });

    const data = await res.json();
    setProducts(data.data.products || []);
    setNumOfWishItems(data.numOfWishItems || 0);
  }

  async function handleRemove(id: string) {
    const token = await getMyUserToken();
    if (!token) return;

    const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
      method: 'DELETE',
      headers: { "Content-Type": "application/json", token: token as string },
      body: JSON.stringify({ productId: id }),
    });

    const data = await res.json();
    if (data.status === "success") {
      fetchWishList(); // تحديث الصفحة وعدد العناصر فورًا
    } else {
      alert("Failed to remove product");
    }
  }

  useEffect(() => {
    fetchWishList();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Wish List</h1>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-6 text-left">#</th>
              <th className="py-3 px-6 text-left">Image</th>
              <th className="py-3 px-6 text-left">Product Name</th>
              <th className="py-3 px-6 text-left">Price</th>
              <th className="py-3 px-6 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.map((product, index) => (
              <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 px-6">{index + 1}</td>
                <td className="py-3 px-6">
                  {product.imageCover ? (
                    <img src={product.imageCover} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center text-gray-400">
                      No Image
                    </div>
                  )}
                </td>
                <td className="py-3 px-6">{product.name}</td>
                <td className="py-3 px-6">{product.price ? `${product.price} LE` : 'N/A'}</td>
                <td className="py-3 px-6">
                  <button
                    onClick={() => handleRemove(product.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
