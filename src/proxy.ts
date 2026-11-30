import { redirect } from "next/navigation"
import { auth } from "./auth"
import { NextResponse } from "next/server";

export const proxy= auth((req)=>{

    const session= req.auth
    const pathname= req.nextUrl.pathname

    // if(!session && req.nextUrl.pathname.startsWith("/dashboard")){
    //     return NextResponse.redirect(new URL("/auth/login", req.url))
    // }
    const isLoggedIn= !!session
    const isAuthPage= pathname.startsWith("/auth")
    
    if(isLoggedIn && isAuthPage){
        return NextResponse.redirect(new URL("/", req.url))
    }

    if(!isLoggedIn && pathname.startsWith("/dashboard")){
        return NextResponse.redirect(new URL("/auth/login", req.url))
    }
    return NextResponse.next()
})

export const config= {
    matcher:["/dashboard/:path*", "/auth/:path*"]
}
