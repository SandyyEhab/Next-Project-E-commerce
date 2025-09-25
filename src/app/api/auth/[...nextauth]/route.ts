// import { NextRequest, NextResponse } from "next/server";
// import { date } from "zod";

import { nextAuthConfig } from "@/next.auth/nextAuth.config";
import NextAuth from "next-auth";

// export function GET(req: NextRequest){

//   return  req.cookies.get('user-token')?.value ? NextResponse.json({
//         message: "success",
//         data: [{ name: "Ahmed" , age: 30 }]
//     }) :NextResponse.json ({message: "failed"});
    
// }


// import NextAuth from "next-auth";
// import { NextAuthOptions } from "next-auth";
// import Credentials from "next-auth/providers/credentials";

// const nextAuthConfig : NextAuthOptions = {
//     providers: [ 


//         Credentials({
//               name: "Fresh Cart",
//               authorize: async function( credentials, req){

//             const res = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signin',{
//                     method: "post",
//                     body: JSON.stringify(credentials),
//                     headers: {
//                         "Content-Type" : "application/json"
//                     }
//                 } )

//                 const finalRes = await res.json();
//                 console.log('finalRes authorize', finalRes);

//                 if ( finalRes.message == "success" ){
//                     const { role, ...rest } = finalRes.user;
//                     return rest; 
//                 }

//                 return null;
                
//               },
//               credentials: {
//                 email: { type: 'email' },
//                 password: { type: 'password' },
//               }




//         }),

//      ],

// }


const nextHandler = NextAuth(nextAuthConfig);

export { nextHandler as GET , nextHandler as POST };