import React from "react";
import { productType } from "../_interfaces/products"
import ProductCard  from "../_Components/ProductCard/ProductCard";
import { cookies } from "next/headers";
export async function getAllproducts(): Promise<productType[]|null>{
  try{

  const res = await fetch('https://ecommerce.routemisr.com/api/v1/products');
const finalRes = await res.json();

// console.log('finalRes', finalRes.data);
return finalRes.data;
  }
  catch(error){
    console.log('error' , error);
    return null;

  }
  } 

  export async function getSpecifiedProducts(id: string) : Promise<productType | null>
  {
  try{

  //  const cookie  =  await cookies()
  // console.log ('token', cookie.get('user-token')?.value)

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
const finalRes = await res.json();

// console.log('finalRes', finalRes);
return finalRes.data;
  }
  catch(error){
    console.log('error' , error);
    return null;

  }
  }