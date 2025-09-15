'use client'
import Script from 'next/script'
import Color from '../color/page'
export default function script(){
return(
    <div>
        <Script
        src='location.js'
        onLoad={()=>{console.log('file loaded')}}/>
        <h1>User PAgeee</h1>
        <Color/>
        <h1>color use kia </h1>
    </div>
)
}