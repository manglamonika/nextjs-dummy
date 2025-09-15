"use client"

import { useRouter } from "next/navigation"

export default function DeleteProduct(props){
    const router=useRouter
    console.log(props.id)
    const deleteRecord=async()=>{
        let data=await fetch('http://localhost:3000/api/products/'+props.id,{
            method:"delete"
        })
        data=await data.json();
         if(data.success){
            alert('data deleted')
            router.push('/products')

         }
    }
    return(
        <div>
            <button  onClick={deleteRecord}>Delete</button>
        </div>
    )
}