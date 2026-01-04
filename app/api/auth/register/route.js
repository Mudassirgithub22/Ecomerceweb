import connectiondb from '@/lib/databaseconnection';
import { zSchema } from "@/lib/LoginSchema"
import { catchError, response } from "@/lib/helperfunction";
import userModal from "@/Modal/User.modal";
import { emailVerificationLink } from "@/Email/Email";
import { SignJWT } from "jose" ;
import { NextResponse } from 'next/server';



export  async function POST(request) {
    try
    {
        await connectiondb()
        const validationSchema=zSchema.pick({
            name:true, email:true, password:true
        })
        const payload= await request.body;
        const validatedata=validationSchema.safeParse(payload)
        if (!validatedata.success){
           return response(false, 401, 'Invalid or missing field ',validatedata.error)
        } 
        const {name, email, password}=validatedata.data;
    
        const checkUser=await userModal.exists({email}); 
        if (checkUser){
            return response(true ,400, 'user already register.') 
        }
        const newregisteration=new userModal({
            name, email, password 
        }) 
        await newregisteration.save()
        const secret =new TextEncoder().encode(process.env.SECRET_KEY);
        const token=await new SignJWT({ userId: newregisteration._id})
        .setIssueAt() 
        .setExpirationTime('1h') 
        .setProtectedHeader({alg: 'HS256'})
        .sign(secret)
     
        await sendMail('Email verification request from dev',
            email, emailVerificationLink(`${process.env.NEXT_PUBLIC_BASE_URL}${token}`))
                
        return response(true ,200, 'Registration success, please verify.')           
    }
    catch(error)
    {
        catchError(error)
    }
}
   


