"use client"
import Link from "next/link"
import './about.css'
import { usePathname } from "next/navigation"
export default function Layout({children}){
const pathName=usePathname();
console.log(pathName)

    return(
        <div>
            {
                pathName!=="/about/aboutteacher"?

                 <ul className="about-menu">
                <li ><h4>Navbar</h4></li>
                <li>
                    <Link href='/about'>About Main</Link>
                </li>
                <li>
                    <Link href='/about/aboutstudent'>student about</Link>
                </li>
                <li>
                    <Link href='/about/aboutteacher'> Teacher about</Link>
                </li>
            </ul>
            :<Link href='/about'>Go to main about Page</Link>
            }
           
        {
            children
        }
        </div>
    )
}