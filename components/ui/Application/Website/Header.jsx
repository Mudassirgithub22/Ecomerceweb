"use client"
import  Link  from 'next/link';
import React, {useState} from 'react';
import logo from '@/public/assets/images/logo-black.png';
import Image from 'next/image';
import { T_shirt, Website_About, website_home, website_login, Website_Shop } from '@/Route/Websiteroutepage';
import { IoSearchSharp } from "react-icons/io5";
import { CiShoppingCart } from "react-icons/ci";
import { VscAccount } from "react-icons/vsc";
import { HiMiniBars3 } from "react-icons/hi2"
import { IoMdClose } from "react-icons/io";


  
const Header = () => {
    const [isMobilemenue,setismobilemenue]=useState(false)
  return ( 
    <div className='bg-white border-b lg:px-32 px-4 '>
        <div className='flex justify-between items-center'>
            <Link href={website_home}>
                <Image 
                    src={logo}
                    width={203}
                    height={146}
                    alt='logo'
                    className='lg:w-32 w-24'
                />
            </Link>
            <div className='flex justify-between gap-20 items-center'>
                <nav className={`lg:relative lg:w-auto lg:top-0 lg:h-auto lg:left-0 lg:p-0 bg-white fixed 
                    z-0 top-0 w-full ${isMobilemenue? 'left-0':'-left-full'} `}> 

                <div className='lg:hidden flex justify-between items-center bg-gray-50 
                    py-3 border-b px-3'>
                <Image 
                    src={logo}
                    width={203}
                    height={146}
                    alt='logo'
                    className='lg:w-32 w-24'
                />    
                <button type='button'onClick={()=>{setismobilemenue(false)}}>
                    <IoMdClose size={25} className='text-gray-500 Hover:text-primary cursor-pointer '/>
                </button>

                </div>
                    <ul className='lg:flex gap-10 justify-between items-center px-3' >
                        <li className='text-gray-600 hover:text-primary hover:font-semibold'>
                            <Link href={website_home} className='block py-2'>
                                Home
                            </Link>
                        </li>
                        <li className='text-gray-600 hover:text-primary hover:font-semibold'>
                            <Link href={T_shirt}>
                                T-shirt 
                            </Link>
                        </li>
                        <li className='text-gray-600 hover:text-primary hover:font-semibold'>
                            <Link href={Website_About}>
                                About
                            </Link>
                        </li>
                        <li className='text-gray-600 hover:text-primary hover:font-semibold'>
                            <Link href={Website_Shop}>
                                Shop
                            </Link>
                        </li>
                    </ul>
                </nav>
                <div className='flex justify-center items-center gap-8'>
                    <button type='button'>
                    <IoSearchSharp className='text-gray-600 hover:text-primary cursor-pointer '
                        size={25}/>
                    </button>  
                                 
                    <CiShoppingCart className='text-gray-600 hover:text-primary cursor-pointer '
                        size={25}/>  
                    <Link href={website_login}>       
                    <VscAccount className='text-gray-600 hover:text-primary cursor-pointer '/>
                      </Link>
                    <button type='button' className='lg:hidden block' onClick={()=>{setismobilemenue(true)}}>
                        <HiMiniBars3 size={25} className='text-gray-500 Hover:text-primary cursor-pointer'/>
                    </button>
                   
                </div>
            </div> 
        </div>  
    </div>
  )
}

export default Header;
