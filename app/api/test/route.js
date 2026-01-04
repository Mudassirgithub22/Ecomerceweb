import {connectdb} from '@/lib/mongoose';

import { NextResponse } from 'next/server'

export async function get() {
    try{
    await  connectdb()
    return NextResponse.json({
       success:true,
       message:'connection successfull'
    })
}
catch(err){
    console.log(err)
   
}
}

