// import {NextResponse} from'next/server';

// export function  middleware(request){
//     if(request.nextUrl.pathname!=='/login'){
//     return NextResponse.redirect(new URL ('/login',request.url))

//     }
// }
// export const config={
//     matcher:['/about/:path*','/studentlist/:path*']
// }


import {NextResponse} from'next/server';

export function  middleware(request){
    const loggedIn=false;

    if(!loggedIn && request.nextUrl.pathname.startsWith('/about')){
    return NextResponse.redirect(new URL ('/login',request.url))

    }
    return NextResponse.next()
}


// function anagram(a,b){
//     let arr1=a.split('').sort().join('')
//     let arr2=b.split('').sort().join('')
//     if(arr1.length!==arr2.length)return false;
//     for(let i=0;i<str1.length;i++){
//         if(str1[i]!==str2[i]){
//             return false
//         }
//         return true
//     }

// }
// console.log(anagram('silent','listen'))

// function reverse(str){
//     let start=0;
//     let end=str.length-1;
//     while(start<end){
//         [str[start],str[end]]=[str[end],str[start]]
//         start++;
//         end--
//     }
//     return str.join('')

// }
// console.log(reverse('monika'))


// function duplicate(str){
//     let dup=""

// for(let ch of str){
//     if(!dup.includes(ch)){
//         dup=dup+ch
//     }
// }
// return dup
// }
// console.log(duplicate('hiihaa'))


// function palidrome(strr){
//     let arr3=strr.split('')
//     let start=0
//     let end=strr.length-1
//     while(start<end){
//         if(arr3[start]!==arr3[end]){
//             console.log('not ')
//         }
//         else{
//           console.log('palidrome')
//         }
//         return arr3.join('')
//     }

// }
// console.log(palidrome('madam'))

