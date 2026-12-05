import Image from "next/image"
import registerImage from "@/assets/login.png"
import { RegisterForm } from "@/features/auth/register/components/RegisterForm"
import {getTranslations} from 'next-intl/server';

export const metadata= {
    title: "Register",
    description: "Register page"
}

async function page() {
    const t= await getTranslations('auth.register')
    return (
        <div className="flex max-sm:flex-col items-stretch gap-3 bg-card border border-border rounded-lg flex-1 max-sm:py-5 max-sm:px-4 shadow-[0_8px_40px_rgba(23,26,34,0.10)] dark:shadow-[0_8px_40px_rgba(255,255,255,0.06)]">

            <div className="flex-1 relative items-stretch w-full flex  justify-center max-sm:hidden">
                <div className="after:content-[''] after:absolute after:inset-0 after:bg-linear-to-l after:from-white/80 after:via-white/25 after:to-transparent min-h-full">
                    <Image src={registerImage} alt="login image" placeholder="blur" fill className="object-cover rounded-l-lg brightness-65 min-h-full"/>
                </div>
                <div className="relative z-10 flex flex-col justify-center gap-4 w-fit px-8">
                    <p className="w-10 h-0.5 bg-primary rounded-lg"></p>
                    <h2 className="text-4xl font-bold text-white ">{t('heroTitle')}</h2>
                    <p className="text-white">{t('heroDescription')}</p>
                </div>
            </div>

            <div className="flex-1 p-5 max-sm:w-full">
                <RegisterForm/>
            </div>

        </div>
    )
}

export default page
