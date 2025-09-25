"use client";

import React from "react";
import Link from "next/link";
import { ProductCardProps } from "./productCard.types";
import { Button } from "@/components/ui/button";
import { getMyUserToken } from "@/utils/utils";

export default function ProductCard({ product }: ProductCardProps) {
  async function addToCart(productId: string) {
    try {
      const token = await getMyUserToken();

      if (!token) {
        window.location.href = "/login";
        return;
      }

      const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token: token as string,
        },
        body: JSON.stringify({ productId }),
      });

      const data = await res.json();
      console.log("Added to cart:", data);

      if (res.ok) {
        alert("The product has been added to the cart!");
      } else {
        alert('Failed to add the product to the cart.');
      }
    } catch (err) {
      console.error("Error adding to cart:", err);
      alert("An error occurred while adding the product.");
    }
  }

  return (
    <div
      key={product.id}
      className="p-4 rounded-lg shadow hover:shadow-lg transition"
    >
      <Link href={`/productDetails/${product.id}`}>
        <img
          src={product.imageCover}
          alt={product.title}
          className="w-full h-40 object-contain rounded"
        />
        <h2 className="font-bold mt-2">{product.title}</h2>
        <p className="text-gray-700">{product.price} LE</p>
      </Link>

      <Button
        onClick={() => addToCart(product.id)}
        className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white"
      >
        Add To Cart
      </Button>
    </div>
  );
}
