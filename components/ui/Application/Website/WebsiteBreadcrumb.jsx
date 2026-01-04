import { website_home } from '@/Route/Websiteroutepage'
import Link from 'next/link'
import React from 'react'

const WebsiteBreadcrumb = ({props}) => {
  return (
    <div className="py-10 flex justify-center items-center bg-[url('/assets/images/page-title.png')]
    bg-cover bg-center">
        <div>
            <h1 className='text-2xl font-semibold mb-2 text-center'>{props.title}</h1>
                <ul className='flex gap-2 justify-center'>
                    <li><Link href={website_home}>Home</Link></li>
                    {props.links.map((item,index)=>(
                        <li key={index}>
                            <span className='me-1'>/</span>
                            {   item.href ?
                            <Link href={item.href}> {item.label}</Link>
                            :
                            <span>{item.label}</span>
                            }
                        </li>
                    ))}
                </ul>
            
        </div>
    </div>
  )
}

export default WebsiteBreadcrumb
