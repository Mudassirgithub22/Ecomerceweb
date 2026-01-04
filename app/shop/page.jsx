import React from 'react';
import { Website_Shop } from '@/Route/Websiteroutepage';
import WebsiteBreadcrumb from '@/components/ui/Application/Website/WebsiteBreadcrumb';
import Filter from '@/components/ui/Application/Website/Filter';
import { GiReturnArrow } from "react-icons/gi";
import { FaShippingFast } from "react-icons/fa";
import { FaHeadphonesAlt } from "react-icons/fa";
import { BiSupport } from "react-icons/bi";
import { TbRosetteDiscountFilled } from "react-icons/tb";
import FeatureProducts from '@/components/ui/Application/Website/FeatureProducts';
 
 
const breadcrumb={
    title:'Shop',
    links:[
      {label:'shop',href:Website_Shop}
    ]
  }

const Shop = () => {
  
  return (
    <div>
          <WebsiteBreadcrumb props={breadcrumb}/>
          <section className='lg:grid-cols-2 sm:gap-10 gap-2'>
            <div className=' flex gap-4'>
              <FeatureProducts/>
            </div>
          </section>
          
    </div>
  )
}

export default Shop;


