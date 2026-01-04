"use client"
import React from 'react'
import Image from 'next/image';
import Link from 'next/link'
import { useState}  from 'react'
import { IoIosArrowRoundForward } from "react-icons/io";
import product1 from '@/public/assets/products/41o7qz+iJfL.jpg';
import product2 from '@/public/assets/products/51s3QfodazL._SY879_.jpg';
import product3 from '@/public/assets/products/51e9634fE5L._SY879_.jpg';
import product4 from '@/public/assets/products/61hMZIrJCTL._SY879_.jpg';
import product5 from '@/public/assets/products/61I7ngUe1nL._SX679_.jpg';
import product6 from '@/public/assets/products/61n8G12sUML._SY879_.jpg';
 
const product_items=
[ 
  {
    id:1,
    image:product1,
    description:'T-Shirt',
    price:20
  }, 
  {
    id:2,
    image:product2,
    description:'Hoodie',
    price:50 
  },
  {
    id:3,
    image:product3,
    description:'T-shirt',
    price:100 
  },
  {
    id:4,
    image:product4,
    description:'Half sleeve',
    price:20  
  },
  {
    id:5,
    image:product5,
    description:'Full sleeve',
    price:50
  },
  {
    id:6,
    image:product6,
    description:'Hoodie',
    price:100
  }
]
const Tshirt = () => {
    const [selectedPrice, setSelectedPrice] = useState(null);
   
     const filteredProducts = selectedPrice
       ? product_items.filter(item => item.price === selectedPrice)
       : product_items;
  return (
    <> 
       <section className='lg:px-32 px-4 sm:py-10 '>
             <div className='flex justify-between items-center'>
               <h2 className='semi-bold text-3xl font-semibold'>FeatureProducts</h2>           
                   <Link onClick={()=>setSelectedPrice(null)} href={""} className='flex items-center gap-2 underline underline-offset-4 hover:text-primary '> 
                     View All
                       <IoIosArrowRoundForward/>
                   </Link>
             </div>
             <div className=' flex gap-2 items-center'>
               <h3 className='font-bold'>Select Price:</h3>
               <button onClick={() => setSelectedPrice(20)}  className='Filter_Price radio-btn hover:bg-violet-500'>20</button>
               <button onClick={() => setSelectedPrice(50)}  className='Filter_Price radio-btn hover:bg-violet-500'>50</button>
               <button onClick={() => setSelectedPrice(100)} className='Filter_Price radio-btn hover:bg-violet-500'>100</button>
             </div>
         <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredProducts.map((item) => (
             
             <div
               key={item.id}
               className="image-section hover:shadow-2xl p-4 border rounded"
             >
               <Image
                 src={item.image}
                 alt={item.description}
                 width={300}
                 height={300}
                 className="object-cover"
               />
   
               <div className="image-bottom mt-3">
                 <h3 className="font-semibold">{item.description}</h3>
                 <p>${item.price}</p>
               </div>
             </div>
           ))}
         </section>
       </section>
       </>
  );
};


export default Tshirt
