
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectionStr } from "@/database/db";
import { Product } from "@/database/model/Product";
export async function GET(){
      console.log("✅ API Called");   // 👈 sabse pehla log

let data =[]; 
try{
    await mongoose.connect(connectionStr);
        console.log("✅ DB Connected");   // 👈 connection confirm karo

    data=await Product.find()
    console.log("✅ Data Fetched:", data);

}catch(error){
     console.error("Mongo Error:", error);  // 👈 actual error dekho console me

    data={result:"error"}

}
return NextResponse.json({result:data ,success:true},{status:200})
}




// export async function POST(){
//     await mongoose.connect(connectionStr)
//     let product=new Product({
//         name:"monika",
//          price:'3000',
//         company:'samsung',
//          color :'blue'

//     })
// const result=await product.save()
//     return NextResponse.json(result,{status:200})
// }
//isko humne postman or backend m data save krwa rhe h static yha likhke

export async function POST(request){
    const payload=await request.json()
    await mongoose.connect(connectionStr)
    let product=new Product(payload)
const result=await product.save()
    return NextResponse.json(result,{status:200})
}
//hmne kya kia h mongodb se backend connectkia  fr post req se data database m save krwaya h
// isme hum postman pr chnge kr rhe h or data database m chnge hoi rha h 