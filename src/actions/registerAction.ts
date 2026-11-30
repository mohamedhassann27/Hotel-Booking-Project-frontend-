"use server"

import { signIn } from "@/auth";
import RegisterFormData from "@/features/auth/register/types";

export default async function registerAction(data: RegisterFormData) {
    // console.log("Register action data:", data);
    let result;
    try{
        const res= await fetch(`${process.env.BACKEND_URL}/auth/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        // console.log("Register action response status:", res);
        result= await res.json()
        if(!res.ok){
            return result
        }
    }catch(error){
        // console.error("Error during registration:", error);ب
        return { success: false, message: "An error occurred during registration. Please try again later." };
    }

    await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect:false
    })
    return result
}