'use client'

export default function ClientPage({e}){
    console.log(e)
    return(
        <div>
            <button onClick={()=>alert(e)}>Click Me</button>
        </div>
    )
}