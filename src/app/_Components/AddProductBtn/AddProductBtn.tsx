"use client";

import { addProductToCart } from "@/app/cart/cart.action";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { string } from "zod";



export default function AddProductBtn( {id}: { id : string } ) {
  async function handleAddToCart() { 

  //   if (isAddedSuccessfullly) {
  //     toast.success("Product Added Successfully", { position: "top-right" });
  //   } else {
  //     toast.error("Error occurred while adding", { position: "top-right" });
  //   }
  addProductToCart( id ) ;
  }

  return (
    <Button onClick={handleAddToCart} className="w-full my-2 cursor-pointer">
      Add to Cart
    </Button>
  );
}
