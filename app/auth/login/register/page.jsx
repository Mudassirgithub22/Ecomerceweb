"use client"
import React from 'react'
import { zodResolver } from "@hookform/resolvers/zod"
import { zSchema } from "@/lib/LoginSchema"
import { Card, CardContent } from "@/components/ui/card"
import { useForm } from "react-hook-form";
import Link from 'next/link';
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import {
  Form, 
  FormControl, 
  FormField,  
  FormItem, 
  FormLabel, 
  FormMessage, 
} from "@/components/ui/form" 
import { Input } from "@/components/ui/input"
import Image from "next/image"
import logo from "@/public/assets/images/logo-black.png"
import Buttonloading from "@/components/ui/Application/Buttonloading"
import { useState } from "react";
import { website_login } from "@/Route/Websiteroutepage";
import axios from 'axios'
  
const formSchema = zSchema.pick({
  name: true,
  email: true, 
  password: true, 
  confirmPassword:true
})

const Registerpage = () => {
 
  const [loading,setloading]=useState(false)
  const [istypepassword, setistypepassword ]=useState()
  
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name:"",
      email: "", 
      password: "", 
    },
  })
 
  const Submitdata = async (values) => {
    try { 
      setloading(true)
      localStorage.setItem('registration Data',JSON.stringify((values)))
      alert("Registeration successfully")
      
    //   const {data:registerResponse}=await axios.post('/api/auth/register',values )
    //   if(!registerResponse.success){
    //     throw new Error(registerResponse.message); 
    //   } 
    //   form.reset()
    //   alert(registerResponse.message)
      
    } catch (error) {
      console.log(error)
    }
    finally{
      setloading(false)
    }
  }
  return (
    <Card className=" w-[450px]">
      <CardContent className="">
            <Image src={logo} width={logo.width} height={logo.height} className="max-w-[150px]" alt="logo" />
                <div className='text-center'>
                    <h1 className='text-3xl font-bold'>Register into Account</h1>
                    <p>Register into your account by filling out the form below</p>
                </div>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(Submitdata)}>
            <div className="mb-4"> 
            <FormField 
              control={form.control}
              name="name" 
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full name</FormLabel>
                  <FormControl>
                     <Input type="name" placeholder="Enter Fullname" {...field} />
                  </FormControl>
                  <FormMessage/>
                </FormItem>
              )} 
            /> 
        </div>
        <div className="mb-4">
            <FormField 
              control={Form.control}
              name="email" 
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl> 
                     <Input type="email" placeholder="Enter Email" {...field} />
                  </FormControl>
                  <FormMessage/>
                </FormItem>
              )} 
            /> 
        </div>
        <div className="mb-5">
            <FormField 
              control={form.control}
              name="password" 
              render={({ field }) => (
                <FormItem  className="relative">
                  <FormLabel>Password</FormLabel>
                  <FormControl> 
                    <Input placeholder="*********" {...field} />
                  </FormControl> 
                </FormItem>
              )}
            />
         </div> 
        <div className="mb-5">
            <FormField 
              control={Form.control}
              name="confirmPassword" 
              render={({ field }) => (
                <FormItem  className="relative">
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl> 
                    <Input type={istypepassword? 'password':'text'} 
                    placeholder="*********" {...field} />
                  </FormControl> 
                  <button className="absolute top-1/2 right-2" type="button"
                    onClick={()=>setistypepassword(!istypepassword)}>                
                    {istypepassword ? 
                      <FaRegEyeSlash/> 
                         : <FaRegEye/> 
                    } 
                  </button>
                  <FormMessage />
                </FormItem>
              )}
            /> 
         </div> 
            <div className="mb-3"> 
              <Buttonloading  loading={loading} type="submit" text="Register" className="bg-violet-400 w-full cursor-pointer" />
            </div> 
            <div className="text-center">
              <div className=" flex justify-center gap-2"> 
                <p>Already have Account?</p> 
                <Link href={website_login} className="text-primary underline" > Login Account!</Link>
              </div> 
              <a className="text-primary underline" >Forget password?</a>
            </div>
          </form> 
        </Form> 
      </CardContent> 
    </Card>
  )

}
export default Registerpage;


