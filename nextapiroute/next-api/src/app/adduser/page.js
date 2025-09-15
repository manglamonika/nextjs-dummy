"use client"
import { useState } from 'react';
export default function Page(){
    const[name,setName]=useState('');
    const[age,setAge]=useState('');
    const[email,setEmail]=useState('')

    const addUser=async()=>{
        console.log(name,age)
        let response=await fetch ('http://localhost:3000/api/users',{
            method:"POST",
            body:JSON.stringify({name,age,email})
        })
        response=await response.json();
        if(response.success){
            alert('new user added')
        }else{
            alert('somme error please')
        }
        console.log(response)


    }
    return (
        <div>
            <h1 className='add-user'>Add User</h1>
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
            <button  onClick={addUser} className='btn'>button</button>
        </div>
    )
}