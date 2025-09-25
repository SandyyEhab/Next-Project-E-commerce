import AddProductBtn from '@/app/_Components/AddProductBtn/AddProductBtn';
import { getSpecifiedProducts } from '@/app/_services/products.servise';
import { Button } from '@/components/ui/button';
import React from 'react';

type ProductDetailsProps = {
  params: { id: string };
};

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const object = await getSpecifiedProducts(params.id);

  if (!ProductDetails) {
    return;
  }


  if (!object) {
    return <div>Product not found</div>;
  }

  return (
    <div className='grid grid-cols-4 items-center justify-center gap-4'>
      <div className='col-span-1'>
        <img src={object.imageCover} className='w-full' alt={object.title} />
      </div>
      <div className='col-span-3'>
        <h1 className='font-bold text-3xl'>{object.title}</h1>
        <p className='text-gray-500 me-3'>{object.description}</p>
        <h5>
          Price:{' '}
          {object.priceAfterDiscount ? (
            <>
              <span className='line-through me-2.5'>{object.price}</span>
              <span>{object.priceAfterDiscount}</span>
            </>
          ) : (
            <span>{object.price}</span>
          )}
        </h5>
        <h5>Category: {object.category.name}</h5>
        <h5>Brand: {object.brand.name}</h5>
        <h5>
          {object.ratingsAverage} <i className='fa-solid fa-star text-yellow-400'></i>
        </h5>

        
      <AddProductBtn id={object.id} />
      </div>
    </div>
  );
}
