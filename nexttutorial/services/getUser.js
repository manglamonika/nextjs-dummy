 
export default async function getUser(){
 let data=await fetch('https://jsonplaceholder.typicode.com/users')
 return data.json()
}