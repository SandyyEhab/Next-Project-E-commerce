'use server';
import { cookies } from "next/headers";
import { RegisterFormType } from "./registerType";

export async function handleRegister(data: RegisterFormType) {
  try {
    const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'content-type': 'application/json'
      }
    });

    const finalResp = await res.json();
    console.log('finalResp', finalResp);

    if (finalResp.statusMsg === 'success') {
      const cookieStore = cookies() as any;
      cookieStore.set('user-token', finalResp.token, {
        httpOnly: true,
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7
      });
      return true;
    } else {
      return finalResp.message;
    }
  } catch (error) {
    console.log('error', error);
    return "Something went wrong!";
  }
}
