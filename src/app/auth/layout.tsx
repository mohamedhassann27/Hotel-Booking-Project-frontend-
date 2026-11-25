import Navbar from "@/features/auth/components/Nabvar"
import { ReactNode } from "react"

function layout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen">
            <Navbar/>
            <div className="max-w-7xl mx-auto">
                {children}
            </div>
        </div>
    )
}

export default layout
