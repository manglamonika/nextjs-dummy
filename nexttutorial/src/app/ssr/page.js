import getUser from "../../../services/getUser";
import Link from "next/link";
export default async function SSR(){

    const getUserList=getUser();
    const users=await getUserList;
    console.log(users)
    return(
        <div>
            <h1>User List</h1>{
                users.map((item,index)=>(
                    <h2 key={users.id}>
                 <Link  href={`/ssr/${item.id}`} >{item.name} </Link>

                    </h2>
                ))
            }
        </div>
    )
}

export async  function generateStaticParams(){
    const getUserList=getUser();
    const users=await getUserList();
    return users.map(user=>({userId:user.id.toString()}))
}