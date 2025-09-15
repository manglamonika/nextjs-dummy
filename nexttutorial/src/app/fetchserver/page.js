import ClientPage from "./clientpage"

async function ProductList(){
    let data=await fetch('https://dummyjson.com/products')
    data=await data.json()
    return data.products
}

export default async function FetchServer(){
    let products=await ProductList()
    console.log(products)
    return(
        <div>
            <h1>Fetch api from server</h1>
             

            {
                products.map((item,index)=>(
                    <div key={item.id ||index}>
                          <h1 >Name : {item.price}</h1>
                    <ClientPage e={item.price}/> 
                    </div>
                  

                    
                ))
            }
</div>
    )
}
export function generateMetadata({params}){
  return{
    title:"hiiiii"
  }
}