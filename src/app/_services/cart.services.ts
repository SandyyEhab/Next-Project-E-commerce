import { getMyUserToken } from "@/utils/utils";

export async function getUserCart() {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found, please login first");

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    headers: {
      token: token as string,
    },
    cache: "no-store", 
  });

  const final = await res.json();
  return final;
}

export async function addToCart(productId: string) {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found, please login first");

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      token: token as string,
    },
    body: JSON.stringify({ productId }),
  });

  return await res.json();
}

export async function updateCartItem(productId: string, count: number) {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found, please login first");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        token: token as string,
      },
      body: JSON.stringify({ count }),
    }
  );

  return await res.json();
}

export async function removeCartItem(productId: string) {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found, please login first");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
    {
      method: "DELETE",
      headers: {
        token: token as string,
      },
    }
  );

  return await res.json();
}

export async function clearCart() {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found, please login first");

  const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method: "DELETE",
    headers: {
      token: token as string,
    },
  });

  return await res.json();
}
