"use server"

import { cookies } from "next/headers"

export default async function changeLangAction(lang: 'en' | 'ar'){
    const cookie= await cookies()
    cookie.set('locale', lang)
}