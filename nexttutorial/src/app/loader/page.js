async function Load(){
    let data= await fetch('https://dummyjson.com/products');
    let result=await data.json()
    console.log(result)
    return result.products;
}


export default async function Loader(){
    let users=await Load()
    console.log(users)
return(
    <div>
        <h1>user list</h1>
        {
            users.map((item)=>(
            <h1 key={item}>user name :: {item.title}</h1>
            ))
        }
    </div>
)
}