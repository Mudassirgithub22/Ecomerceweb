
import mongoose from "mongoose";

import { date, email, string, trim, url } from "zod";

import bcrypt from 'bcryptjs'



const  userSchema = new mongoose.Schema({
    role:{
            type:string,
            required:true,
            enum:['user', 'admin'],
            default:'user'           
         },
    name:{
            type:String,
            required:true,
            trim:true
         },
    email:{
            type:String,
            required:true,
            unique:true
          }, 
    password:{
        type:String,
        required:true,
        trim:true,
        select:false
            },
    avatar:{
        url:{
            type:String,
            trim:true
        },
        public_id:{
            type:String,
            trim:true
        }
    },
    isEmailverified:{
        type:Boolean,
        default:false
    },
    Phone:{
        type:Boolean,
        trim:true 
    },
    Address:{ 
        type:Boolean,
        trim:true
    }, 
    deleteat:{
        type:date, 
        default:true, 
        index:true 
    }
},{timestamps:true})

userSchema.pre('save',async function (next) {
    if(!this.isModified('password')) return next();
    this.password= await bcrypt.hash(this.password, 10)
    next();
})
 
userSchema.methods={
    comparePassword: async function (password) {
        return await bcrypt.compare(password,this.password) 
    }
}
const userModal= mongoose.models.users || mongoose.model('user', userSchema, 'Users')

export default userModal;



