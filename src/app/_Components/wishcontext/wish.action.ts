'use server';

import { getMyUserToken } from "@/utils/utils";

export async function getUserWishList() {
  const token = await getMyUserToken();
  if (!token) return { products: [], numOfWishItems: 0 };

  const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
    headers: { token: token as string },
    cache: 'no-store', // عشان نجيب البيانات المحدثة دائمًا
  });

  const final = await res.json();
  const { data: { products }, numOfWishItems } = final;

  return { products, numOfWishItems };
}

export async function removeFromWishList(productId: string) {
  const token = await getMyUserToken();
  if (!token) return false;

  const res = await fetch('https://ecommerce.routemisr.com/api/v1/wishlist', {
    method: 'DELETE',
    headers: { "Content-Type": "application/json", token: token as string },
    body: JSON.stringify({ productId }),
  });

  const final = await res.json();
  return final.status === "success";
}
