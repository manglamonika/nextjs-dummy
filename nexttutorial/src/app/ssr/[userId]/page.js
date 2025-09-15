//dynamic older bracket m bnate h
import getUser from "../../../../services/getUser";
import Link from "next/link";

export default async function page(props){
    const getUserList=getUser();
        const users=await getUserList;
        const currentId=props.params.userId;
        const userData=users[currentId-1]
        console.log( 'user',userData)
        console.log('current',currentId)
    return(
        <div>
            <h3>User detail page</h3>
            <h3>Name:{userData.name}</h3>
            <h3>Id:{userData.id}</h3>
            <h3>website:{userData.website}</h3>
            
        </div>
    )
}

export async function generateStaticParams(){
    const getUserList=getUser();
    const users=await getUserList;
    return users.map(user=>({
        userId:user.id.toString()
    }
    ))
}