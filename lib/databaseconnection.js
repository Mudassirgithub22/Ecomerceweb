
import mongoose from "mongoose";

 
export default connectiondb= async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("connected Successfully")
    } 
    catch(err){
    console.log(err)
    }
}
  
let cached= global.mongoose;

if(!cached){
    cached=global.mongoose={
        conn:null, 
        promise:null, 
    }
} 


// const MONGODB_URL = process.env.MONGODB_URL;

// if (!MONGODB_URL) {
//   throw new Error("❌ MONGODB_URL is not defined in .env.local");
// }

// let cached = global.mongoose;

// if (!cached) {
//   cached = global.mongoose = {
//     conn: null,
//     promise: null,
//   };
// }

// async function connectdb() {
//   if (cached.conn) {
//     return cached.conn;
//   }

//   if (!cached.promise) {
//     cached.promise = mongoose.connect(MONGODB_URL, {
//       dbName: "registration",
//       bufferCommands: false,
//     });
//   }

//   cached.conn = await cached.promise;
//   console.log("✅ MongoDB connected successfully");

//   return cached.conn;
// }

// export default connectdb;



