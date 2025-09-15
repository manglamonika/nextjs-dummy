async function getUser(id){
let data=await fetch(`http://localhost:3000/api/users/${id}`);
data=await data.json();
return data.result
}


export default async function({params}){
    console.log('pararaaa',params)
    const user=await getUser(params.userId)
    console.log('user detail',user)
    return(
        <div>
            <h1>user id</h1>
            <h3>Name:{user.name}</h3>
            <h3>Email:{user.email}</h3>
            <h3>Id:{user.id}</h3>
        </div>
    )
}