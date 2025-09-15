"use client"

//yh hum post api ke data ko save krwane ke lie kr rhe h yh module hmara after mongodb connection ke bad ki api ke lie use ho rha h
//isme hum input field bhi denge, use state to get input field,call api,test api
import '../style.css'
import { useState } from 'react'

export default function add(){
    const[name,setName]=useState('')
    const[price,setPrice]=useState('')
    const[color,setColor]=useState('')
    const[company,setCompany]=useState('')

const handleProduct=async()=>{
    console.log(name,price ,color,company)
    let result=await fetch('http://localhost:3000/api/products',{
        method:"POST",
        body:JSON.stringify({name,price,color,company})
    });
    result=await result.json();
    if(result.success){
        alert('new product added')
    }else{
        alert('no product added')
    }
}
    return(
        <div>
            <h1>Link from home page to add product</h1>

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

            <button onClick={handleProduct}
            className='btn'>Add Products</button>
        </div>
    )
}