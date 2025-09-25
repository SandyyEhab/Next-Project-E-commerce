"use client";

import { useEffect, useState } from "react";
import { getMyUserToken } from "@/utils/utils";
import { Link } from "lucide-react";

export default function CartPage() {
  const [cart, setCart] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  async function getUserCart() {
    try {
      const token = await getMyUserToken();
      if (!token) {

        window.location.href = "/login";
        return;
      }

      const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
        headers: {
          token: token as string,
        },
      });

      const final = await res.json();
      setCart(final);
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!cart) return <p>No cart found</p>;

  const handlePay = () => {
    alert(`"Processing payment for an amount"${cart.data.totalCartPrice} LE`);
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 p-4 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>
      <h2 className="text-lg mb-2">
        You will Pay: {cart.data.totalCartPrice} LE
      </h2>
      <h3 className="text-lg mb-6">
        Number of Items: {cart.numOfCartItems}
      </h3>

      <div className="space-y-4">
        {cart.data.products.map((product: any) => (
          <div
            key={product._id}
            className="flex items-center justify-between border-b pb-2"
          >
            <div>
              <h4 className="font-semibold">{product.product.title}</h4>
              <p>Quantity: {product.count}</p>
              <p>Price: {product.price} LE</p>
            </div>
          </div>
        ))}
      </div>

      <Link href="/payment" className="mt-8 text-center">
        <button
          onClick={handlePay}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg font-semibold transition"
        >
          Pay Now
        </button>
      </Link>
    </div>
  );
}
