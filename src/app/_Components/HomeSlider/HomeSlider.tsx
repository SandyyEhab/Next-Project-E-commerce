import React from 'react'
import MySwiper from '../MySwiper/MySwiper';
import Image from "next/image"
import img1 from '../../../assets/images/41nN4nvKaAL._AC_SY200_.jpg'
import img2 from '../../../assets/images/61cSNgtEISL._AC_SY200_.jpg'
import img3 from '../../../assets/images/XCM_Manual_1396328_4379574_Egypt_EG_BAU_GW_DC_SL_Jewelry_379x304_1X._SY304_CB650636675_.jpg'
import blog1 from '../../../assets/images/XCM_Manual_1396328_4379575_Egypt_EG_BAU_GW_DC_SL_Bags_Wallets_379x304_1X._SY304_CB650636675_.jpg'
import blog2 from '../../../assets/images/XCM_Manual_1533480_5305769_379x304_1X._SY304_CB616236518_.jpg'
export default function HomeSlider() {
  return (
   <div className='px-10'>
     <MySwiper imagesList={[img1.src, img2.src, img3.src] } /> 
     <div className='w-1/4'>
   
     <Image src={blog1} className='w-full h-[200px]' alt='blog1'/>
     <Image src={blog2} className='w-full h-[200px]' alt='blog2'/>
     </div>
   </div>
   
  )
}
