import React from 'react'
import {getAllCategories} from '../../_services/categories.service'
import MySwiper from '../MySwiper/MySwiper';

export default async function CategoriesSlider() {

  const allCategories =  await getAllCategories();
   
  if( allCategories == null) {
    return;
  }

  return (
    <div className='p-2'>
      <MySwiper slidesPerView={7} imagesList={allCategories?.map( category => category.image)}/>
    </div>
  )
}
