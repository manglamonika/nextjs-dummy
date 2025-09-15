import { connectionStr } from "@/database/db";
import { Product } from "@/database/model/Product";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
export async function PUT(request,{params}){
    const productID=params.productid;
    const filter={_id:productID}
    const payload=await request.json()
    console.log(payload);

    await mongoose.connect(connectionStr)
    const result=await Product.findOneAndUpdate(filter,payload)
    return NextResponse.json({result,success:true})
}

export async function GET(request,content){

    const productID=content.params.productid;
    const record={_id:productID}
     await mongoose.connect(connectionStr)
     const result=await Product.findById(record)
    return NextResponse.json({success:true,result})
}

export async function DELETE(request,content){
    const productID=content.params.productid;
    const record={_id:productID};
    await mongoose.connect(connectionStr);
    const result =await Product.deleteOne(record);
    return NextResponse.json({result,success:true})
}