import nodemailer from "nodemailer"
import { email, success } from 'zod'


export const sendMail= async( Receiver,subject, body)=>{
const transporter= nodemailer.createTransport ({
   
    host:process.env.NODEMAILER_HOST, 
    port:process.env.NODEMAILER_PORT, 
    secure: false, 
    auth:{
        user: process.env.NODEMAILER_EMAIL,
        pass:process.env.NODEMAILER_PASS
    }
})
 
 const option ={
    from:`"Mudassir dev"<${process.env.NODEMAILER_EMAIL}>`,
    to:Receiver, 
    subject:subject, 
    html:body 
 } 
 try{
    await transporter.sendMail(option)
    return {success:true}

 }
 catch(error){
    return {success: false, message:error.message}
 }
}
   

