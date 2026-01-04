import { NextResponse } from "next/server";
import { success } from "zod";
import { da } from "zod/v4/locales";

export const response=(success,statusCode, message, data={})=>{
    return NextResponse.json((
        success, statusCode, message,data
    ))
}

export const catchError=(error, custommessage)=>{
    if(error.code===11000){
        const keys=object.keys(error.keypattern).join(',')
        error.message=`Duplicate false: ${keys} These fields value must unique`
    } 
    let errorObj={}
    if(process.env.NODE_ENV === 'development'){
        errorObj={
            message:error.message,
            error
        }
    }
    else{
        errorObj={
            message:custommessage||'Internal Server error',
        }
    }
    return response(false,error.code, ...errorObj )
}

