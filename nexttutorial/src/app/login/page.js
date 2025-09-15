import Link from "next/link";
import style from '@/app/style/outside.module.css'
const Login=()=>{

    return(
        <div>
            <h1 className={style.main}>hello login</h1>
            <Link href='/'>Go to HOme Page</Link>
        </div>
    )
}
export default Login;