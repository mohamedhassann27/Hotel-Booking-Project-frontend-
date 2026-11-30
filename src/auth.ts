import loginSchema from "@/features/auth/schemas/loginSchema";
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import Google from "next-auth/providers/google";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [Google, Credentials({
        credentials: {
            email: {type:"email", label:"Email", placeholder:"mohamed@example.com"},
            password: {type:"password", label:"Password", placeholder:"Enter your password"},
        },
        authorize: async (credentials)=>{
            // console.log("Credentials received:", credentials);
            const {email, password}= loginSchema.parse(credentials)
            const res= await fetch(`${process.env.BACKEND_URL}/auth/login`,{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({email, password})
            })
            // console.log("Backend status:", res.status);
            // console.log("Backend response:", await res.clone().text());
            
            if(!res.ok){
                return null
            }
            
            const data= await res.json()

            // console.log("Response data:", data);
            return {
                id: data.user.id,
                name: data.user.name,
                email: data.user.email,
                role: data.user.role,
                accessToken: data.tokens.accessToken,
                refreshToken: data.tokens.refreshToken
            }
        }   
    })],

    callbacks: {
        jwt: async({user, token, account})=>{
            // console.log("JWT callback - user:", user, "token:", token);

            // Handle Google login
            if(account?.provider==="google"){
                const googleIdToken= account.id_token
                // console.log("Google ID Token:", googleIdToken);
                try{
                    const res= await fetch(`${process.env.BACKEND_URL}/auth/google`,{
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({googleIdToken})
                    })
                    if(!res.ok){
                        console.error("Google login failed with status:", res.status);
                        return null;
                    }
                    const data= await res.json()
                    // console.log("Google login response data:", data);
                    token.id= data.user.id
                    token.role= data.user.role
                    token.accessToken= data.tokens.accessToken
                    token.refreshToken= data.tokens.refreshToken
                }catch(error){
                    console.error("Error during Google login:", error);
                    return null;
                }
                return token;
            }

            // Handle credentials login
            if(user){
                token.id= user.id
                token.role= user.role
                token.accessToken= user.accessToken
                token.refreshToken= user.refreshToken
            }
            return token;
        },

        session: async({token, session})=>{
            // console.log("Session callback - token:", token, "session:", session);
            session.user.id= token.id
            session.user.role= token.role
            return session
        },

    },


    pages: {
        signIn: "/auth/login"
    }
})