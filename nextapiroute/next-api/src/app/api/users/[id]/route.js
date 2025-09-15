import { user } from "@/app/util/db";
import { NextResponse } from "next/server";

export function GET(request,content){
    
    const userData=user.filter((item)=>item.id==content.params.id)
    console.log(userData)
    return NextResponse.json(userData.length==0?
        {result:'no data found',status:false}
        :{result:userData[0] ,status:'true'},{status:200})
}

export async function PUT(request,{params}){
    let payload=await request.json();
 payload.id=params.id;

console.log('userId ,payload -----' ,payload.id ,payload)
if( !payload.id || !payload.name || !payload.age || !payload.email){
    return NextResponse.json({result:'req not valid',success:false},{status:400})

}
return NextResponse.json({result:payload,success:true},{status:200})
}


export function DELETE(request,{params}){
    let id=params.id;
    if(id){
 return NextResponse.json({result:'user deleted',success:true},{status:200})
    }else{
         return NextResponse.json({result:'Internal Error,please try after some time',success:false},{status:400})

    }
}