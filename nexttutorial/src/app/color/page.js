'use client'
import { useState } from "react"
import style from '@/app/style/outside.module.css'
export default function Color (){
    const[h1style,setH1Style]=useState({backgroundColor:"green"})
   const[color,setColor]=useState('yellow')
return(
    <div>
        
        <h1 style={h1style}>h1 style</h1>
        <h2 style={{backgroundColor:color==='green'?'green':'yellow'}} >heading 2</h2>
        <button onClick={()=>setH1Style({backgroundColor:'pink'})}>h2 button</button>
        <h1 className={color=='yellow'?style.main:style.main2}>stylinggggg</h1>
        <h3 id={style.orange}>orange color</h3>
    </div>
)
}
//yh code me hmne state ki help se color style chnge kia (we can update style with state)
//style  tage allow nhi krta vo anly js m krte h
//<style></style> not allowed