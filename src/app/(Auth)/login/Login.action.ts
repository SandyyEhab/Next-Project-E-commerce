'use server';

import { cookies } from "next/headers";
import { LoginFormType } from "./loginType";

export async function handleLogin(data: LoginFormType) {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const finalResp = await res.json();
    console.log("finalResp", finalResp);

    if (finalResp.message === "success" && finalResp.token) {
      const cookieStore = cookies() as any;
      cookieStore.set("user-token", finalResp.token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 60 * 60 * 24 * 7, // أسبوع
      });
      return true;
    }

    return finalResp.message || "Invalid login credentials";
  } catch (error) {
    console.error("Login error:", error);
    return "Something went wrong!";
  }
}
