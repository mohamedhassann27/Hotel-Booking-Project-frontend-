"use client"

import { Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import changeLangAction from "@/actions/changeLangAction"
import { useLocale } from "next-intl"

function LangToggle() {

    const locale= useLocale()
    return (
        <div>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline">
                        <p className="flex items-center gap-1.5">
                            <Globe className="h-[1.2rem] w-[1.2rem]" /> {locale=='en'? 'English': 'العربيه'}
                        </p>
                        <span className="sr-only">Toggle Language</span>
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={()=> changeLangAction('en')}>
                    English
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={()=> changeLangAction('ar')}>
                    Arabic (العربية)
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    )
}

export default LangToggle
