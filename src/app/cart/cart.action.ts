'use server';

import { getMyUserToken } from "@/utils/utils";
import { getToken } from "next-auth/jwt";
import { getTargetTriple } from "next/dist/build/swc/generated-native";

export async function addProductToCart( productId:string ){


const token = await getMyUserToken();

if(token){
 const res = await fetch('https://ecommerce.routemisr.com/api/v1/cart' , {
    method: "post",
    body: JSON.stringify({productId}),
    headers: {
      "Content-Type": "application/json",
      token: token as string 
      
    }

  });

  const finalRes = await res.json();

  console.log('finalRes', finalRes);
  
}



}