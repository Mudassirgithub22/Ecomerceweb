"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { zSchema } from "@/lib/LoginSchema"
import { Card, CardContent } from "@/components/ui/card"
import { useForm } from "react-hook-form";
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
import  Link  from 'next/link';
import { Website_register } from "@/Route/Websiteroutepage";
 
const formSchema = zSchema.pick({
  email: true, 
  password: true, 
})
 
export default function Loginpage() {

  const [loading,setloading]=useState(false)
  const [istypepassword, setistypepassword ]=useState()
  
  // ✅ FIX: MOVE useForm INSIDE COMPONENT
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: { 
      email: "", 
      password: "", 
    },
  })

  const Submitdata = async (values) => {
    console.log(values)
  }
  
  return (
    <Card className=" w-[450px]">
      <CardContent className="">
            <Image src={logo} width={logo.width} height={logo.height} className="max-w-[150px]" alt="logo" />
                <div className='text-center'>
                    <h1 className='text-3xl font-bold'>Login into Account</h1>
                    <p>Login into your account by filling out the form below</p>
                </div>
       
        <Form {...form}>
          <form onSubmit={form.handleSubmit(Submitdata)}>
        <div className="mb-4">
            <FormField 
              control={form.control}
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
              <Buttonloading disabled={loading} type="submit" text="login" className="bg-violet-400 w-full cursor-pointer" />
            </div> 
            <div className="text-center">
              <div className=" flex justify-center gap-2 ">
                <p>Don't have Account?</p>
                <Link href={Website_register} className="text-primary underline" >Create Account!</Link>
              </div> 
              <a  className="text-primary underline" >Forget password?</a>
            </div>
              
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

