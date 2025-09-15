'use client'
import Link from "next/link"
import { useRouter } from "next/navigation"
const About = () => {
    const router=useRouter()
  return (
    <div>
     <h1 className="heading"> About Page</h1>
      <button onClick={()=>router.push('/about/aboutstudent')}>Go to aboutStudent PAge</button>
    </div>
  )
}

export default About
