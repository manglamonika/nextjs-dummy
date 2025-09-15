/** @type {import('next').NextConfig} */
const nextConfig = {
//     redirects:async()=>{
//         return[  
//             {
//                 source:'/color',
//                 destination:'/',
//                 permanent:false
//             },
//             {
//                 source:'/ssr/:userId',
//                 destination:'/fetch',
//                 permanent:false
//             }

//         ]
// },
    images:{
     domains:["images.unsplash.com"]
    },
    // output:'export'
    //add config in static HTMl page by run comand nupm run build
};

export default nextConfig;
