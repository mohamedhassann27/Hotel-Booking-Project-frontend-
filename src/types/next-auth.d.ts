import NextAuth, { type DefaultSession } from "next-auth"

declare module "next-auth" {

    interface User {
        id: string;
        role: string;
        accessToken: string;
        refreshToken: string;
    }
    
    interface Session {
    user: {
        id: string;
        role: string;
    } & DefaultSession["user"]
    }
}
    

import { JWT } from "next-auth/jwt"
    
declare module "next-auth/jwt" {
    interface JWT {
        id: string;
        role: string;
        accessToken: string;
        refreshToken: string;
    }
}