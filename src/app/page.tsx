import React from 'react'
import { productType } from './_interfaces/products';
import ProductCard from './_Components/ProductCard/ProductCard';
import {getAllproducts} from "./_services/products.servise"
import HomeSlider from './_Components/HomeSlider/HomeSlider';
import CategoriesSlider from './_Components/CategoriesSlider/CategoriesSlider';



export default async function Home() {

 const allProducts = await getAllproducts(); 

// const res = await fetch('http://localhost:3000/api/myUsers')
// const final = await res.json();

// console.log ('final' , final);

  return (
  <>
<HomeSlider/>

<CategoriesSlider/>

  <div className="grid grid-cols-4 gap-5 w-3/4 mx-auto">
    {allProducts?.map(product =>
      <ProductCard key={product.id} product={product}/>
      
      )}
  </div>

  
  </>
  )
}
