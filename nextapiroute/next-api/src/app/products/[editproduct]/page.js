"use client"

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
export default function Page(props){
        const router = useRouter();   

    const[name,setName]=useState('')
    const[price,setPrice]=useState('')
    const[color,setColor]=useState('')
    const[company,setCompany]=useState('')

    
useEffect(()=>{

getProductdetail()   
},[])
const getProductdetail=async()=>{
    let productId=props.params.editproduct
    let productData=await fetch('http://localhost:3000/api/products/'+productId)
    productData=await productData.json();
    console.log('api',productData)
    if(productData.success ){
        let result=productData.result
        setName(result.name)
        setPrice(result.price)
        setColor(result.color)
        setCompany(result.company)
    }
}

const updateProduct=async()=>{
    let productId=props.params.editproduct
    let data=await fetch('http://localhost:3000/api/products/'+ productId,{
        method:"PUT",
        body:JSON.stringify({name,price,color,company})
    })
    data=await data.json()
    if(data.result ){
        
     alert('product has been updated')
     router.push('/products')
    }

}










    return(
        <div>
            <h1>Update product</h1>

            <input className='input-field'
            type="text"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            placeholder="enter product name"/>

             <input className='input-field'
            type="text"
            value={price}
            onChange={(e)=>setPrice(e.target.value)}
            placeholder="enter product price"/>

             <input className='input-field'
            type="text"
            value={color}
            onChange={(e)=>setColor(e.target.value)}
            placeholder="enter product color"/>

             <input className='input-field'
            type="text"
            value={company}
            onChange={(e)=>setCompany(e.target.value)}
            placeholder="enter company name"/>

            <button 
            className='btn' onClick={updateProduct}>Update Products</button>
            <button className='btn'>
                <Link href='/products'>Back to edit page</Link>
                </button>
        </div>
    )
}