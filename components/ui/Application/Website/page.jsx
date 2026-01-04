import { Website_Shop } from '@/Route/Websiteroutepage'
import React from 'react'
import WebsiteBreadcrumb from './WebsiteBreadcrumb'

const Shop = () => {
    const Breadcrumb={
        title:'shop ',
        links:[
            {label:'shop', href:Website_Shop}
        ]
    }
  return (
    <div>
        <WebsiteBreadcrumb props={Breadcrumb}/>
    </div> 
  )
}

export default Shop
