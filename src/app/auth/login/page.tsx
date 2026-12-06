import Image from "next/image"
import loginImage from "@/assets/login.png"
import { LoginForm } from "@/features/auth/login/components/LoginForm"
import {getLocale, getTranslations} from 'next-intl/server';

export const metadata= {
    title: "Login",
    description: "Login page"
}

async function page() {

    const locale= await getLocale()
    const t= await getTranslations('auth.login')

    return (
        <div className="flex max-sm:flex-col items-stretch justify-center gap-3 bg-card border border-border rounded-lg flex-1 max-sm:py-5 max-sm:px-4 shadow-[0_8px_40px_rgba(23,26,34,0.10)] dark:shadow-[0_8px_40px_rgba(255,255,255,0.06)]">

            <div className="flex-1 relative w-full flex items-center justify-center max-sm:hidden">
                <div className="after:content-[''] after:absolute after:inset-0 after:bg-linear-to-l after:from-white/80 after:via-white/25 after:to-transparent">
                    <Image src={loginImage} alt="login image" placeholder="blur" fill className={`object-cover ${locale=="en"? 'rounded-l-lg': 'rounded-r-lg'} brightness-65`}/>
                </div>
                <div className="relative z-10 flex flex-col justify-center gap-4 w-fit px-8">
                    <p className="w-10 h-0.5 bg-primary rounded-lg mr-auto"></p>
                    <h2 className="text-4xl font-bold text-white">{t('heroTitle')}</h2>
                    <p className="text-white">{t('heroDescription')}</p>
                </div>
            </div>

            <div className="flex-1 p-5 max-sm:w-full">
                <LoginForm/>
            </div>

        </div>
    )
}

export default page
