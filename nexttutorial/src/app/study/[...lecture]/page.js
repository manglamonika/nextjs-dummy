"use client"
export default function Lecture({params}){
    console.log(params)
    return(
        <div>
            <h1>day :{params.lecture[0]}</h1>
            <h1>age :   {params.lecture[1]}</h1>
        </div>
    )
}