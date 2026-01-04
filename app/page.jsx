"use client"
import Footer from '@/components/ui/Application/Website/Footer';
import Header from '@/components/ui/Application/Website/Header';
import MainSLider from '@/components/ui/Application/Website/MainSLider';
import { Button } from '@/components/ui/button'
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'
import banner1 from '@/public/assets/images/banner1.png'
import banner2 from '@/public/assets/images/banner2.png'
import FeatureProducts from '@/components/ui/Application/Website/FeatureProducts';
import advertisingbanner from '@/public/assets/images/advertising-banner.png';
import Testimonial from '@/components/ui/Application/Website/Testimonial';
import product1 from '@/public/assets/products/41o7qz+iJfL.jpg';
import product2 from '@/public/assets/products/51BaWHbbziL._SX679_.jpg';
import product3 from '@/public/assets/products/51e9634fE5L._SY879_.jpg';
import product4 from '@/public/assets/products/61hMZIrJCTL._SY879_.jpg';
 
  
const Homepage = () => {
  return (
    <>
    <section>
      <MainSLider/> 
      <section className='lg:px-32 px-4 sm:pt-20 pt-5 pb-10'>
     
          <div className=' flex  rounded-lg overflow-hidden gap-6 '>
            <Link href={""}>
            <Image
             src={banner1}
             width={banner1.width}
             height={banner1.height}
             alt='banner1'
             className='transition-all hover:scale-110 h-70 '
             />
          </Link>
          <Link href={""}>
             <Image
             src={banner2}
             width={banner2.width}
             height={banner2.height}
             alt='banner1'
             className='transition-all hover:scale-110 h-70 '
             />
          </Link>
        </div>
      </section>
     
    </section>
          <FeatureProducts/>
            <section className='lg:px-32 px-4 sm:pt-20 pt-5 pb-10'>
              <Image src={advertisingbanner}
              height={advertisingbanner.height}
              width={advertisingbanner.width}
              alt='advertiser'
              />
            </section>

            <Testimonial/>

    </>
  )
}
     
export default Homepage;


 




