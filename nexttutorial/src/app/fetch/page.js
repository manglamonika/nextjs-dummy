'use client'
import { useEffect,useState } from "react"
export default   function Fetch(){
const[product,setProduct]=useState([])

    useEffect(()=>{
      async function fetchdata(){
    let data=await fetch('https://dummyjson.com/products')
       let result=await data.json()
       setProduct(result.products)
       console.log(result.products)
      }
   fetchdata()
    },[product])

    return(
        <div>
            <h1 style={{backgroundColor:"blue"}}>Product List</h1>
            {
              product.map((item,index)=>(
                <h1 key={item.id||index}>{item.id}</h1>
              ))

            }
        </div>
    )

}
