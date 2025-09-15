
'use client'
import styles from "./page.module.css";
import Link from 'next/link'
import { useRouter } from "next/navigation";
import custom from './custom.module.css'
import other from './other.module.css'
import Image from "next/image";
import profile from '../../public/vercel.svg'
export default function Home() {
  console.log(profile)
  const router=useRouter();
  const navigate=(name)=>{
    router.push(name)
  }

return(
  <main className={styles.main}>
    <h1>Basic Navigation</h1>
    <h2>Fetch api from server</h2>
    <Link href='/login'>Go to Login</Link>
    <Link href='/about'>Go to About </Link>
    <Link href='/fetchserver'>fetch api </Link>
    <button  className={custom.main} onClick={()=>router.push('/login')}>Go to LOgin Page</button>
   <button  className ={other.main} onClick={()=>navigate('/about')}>Go to About Page</button>
    {/* <Image src={profile} width={200} height={200}/>
    <img src={profile.src}/> */}
    <Image 
  src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
     width={800} height={800} alt="girl logo"  />

  </main>
)

}








// 'use client'
// import styles from "./page.module.css";
// import { useState } from "react";
// export default function Home() {
//   const[shape,setShape]=useState("anil")
//     const apple=()=>{
// setShape('anilllllll')
//     }

//     const InnerComponent=()=>{
//       return(
//         <h1>hum component ke andr inner component bhi rkh skte h</h1>
//       )
//     }
//   return (
//     <div className={styles.page}>
//       <User name='Moniikka'/>
//       <User name='Peter'/>
    
//           <main className={styles.main}>
//         <h1>Home Page</h1> 
//         <button onClick={()=>alert ('hello')}>Clckk</button>
//         <button onClick={()=>apple()}>Click Me {shape}</button>
//         <InnerComponent/>
//       </main>
//     </div>
//   );
// }


// const User=(props)=>{
//   return(
//     <div>
//       <h2>User Name :{props.name}</h2>
//     </div>
//   )
// }