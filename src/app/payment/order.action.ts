'use server';
import { getMyUserToken } from "@/utils/utils";
import { revalidatePath } from "next/cache";

export type shippingAddressType = {
  details: string;
  phone: string;
  city: string;
};

export async function createCashOrder(cartId: string, shippingAddress: shippingAddressType) {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found. Please login first.");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`, {
    method: "POST",
    body: JSON.stringify({ shippingAddress }),
    headers: {
      "Content-Type": "application/json",
      token,
    },
  });

  const final = await res.json();

  if (final.status === "success") {
    revalidatePath("/cart");
    return true;
  } else {
    return false;
  }
}

// ✅ إنشاء أوردر أونلاين (Checkout)
export async function createOnlineOrder(cartId: string, shippingAddress: shippingAddressType) {
  const token = await getMyUserToken();
  if (!token) throw new Error("No token found. Please login first.");

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
    {
      method: "POST",
      body: JSON.stringify({ shippingAddress }),
      headers: {
        "Content-Type": "application/json",
        token,
      },
    }
  );

  const final = await res.json();

  if (final.status === "success") {
    revalidatePath("/cart");
    return final;
  } else {
    return false;
  }
}
