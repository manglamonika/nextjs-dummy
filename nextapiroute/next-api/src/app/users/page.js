import Link from "next/link";
import DeleteUser from './../util/Deleteuser'
//client side
async function getUsers(){
    let data=await fetch('http://localhost:3000/api/users')
    data=await data.json();
    return data;
}
export default  async function Page(){
    const users=await getUsers();
    console.log(users)
    return(
        <div>
            <h1>User List</h1>
            {
                users.map((item,index)=>(
                    <div className='display:inline-block w-3/5 bg-red-200  '>

                    <span   key={item.id || index}>{item.name}
                    <Link  href={`users/${item.id}`}>{item.name}</Link></span>
                    
                    <span  > <Link  href={`users/${item.id}/update`}>Edit</Link></span>
                    <DeleteUser id={item.id}/>
                    </div>
                ))
            }
        </div>
    )
}