"use client"
import { useState,useEffect } from "react";

export default function Page({params}){
    let id=params.userId
    console.log('id',id)
      const[name,setName]=useState('');
        const[age,setAge]=useState('');
        const[email,setEmail]=useState('')

        useEffect(()=>{
            getUserDetails()

        },[])

        const getUserDetails=async()=>{
         let data=   await fetch('http://localhost:3000/api/users/'+id);
         data=data.json();
         setName(data.result.name)
         setAge(data.result.age)
         setEmail(data.result.email)

        }

        const updateUser=async()=>{
            console.log(name,age,email);
            let result=await fetch ('http://localhost:3000/api/users/'+id,{
             method:"PUT",
            body:JSON.stringify({name,age,email})
            });
           result=await result.json()
           console.log(result)
           if(result.success){
            alert('user info updated')
           }else{
            alert('please add info')
           }
        }
    return(
        <div>
            <h1>Update user detail</h1>
             <input
            type="text"
            placeholder="Enter Name" className="input-field" 
            value={name}
            onChange={(e)=>setName(e.target.value)}/>
           
           <input
            type="text"
            placeholder="Enter Email" className="input-field"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}/>

            <input
            type="text"
            placeholder="Enter Age" className="input-field"
            value={age}
            onChange={(e)=>setAge(e.target.value)}/>

            <button onClick={updateUser}>Update User</button>
        </div>
    )
}