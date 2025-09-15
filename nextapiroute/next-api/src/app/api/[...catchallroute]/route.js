import { NextResponse } from "next/server";

export async function GET(req,content){
    console.log(content);
    let studentDetails=content.params.catchallroute;
    console.log(studentDetails)
return NextResponse.json({result:studentDetails},{status:200}) 
}
// Nextjs
// moniikam123_db_user

// mongodb+srv://moniikam123_db_user:Nextjs@cluster0.3rum92w.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0