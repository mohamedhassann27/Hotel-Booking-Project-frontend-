"use client"
import Link from "next/link"
import LangToggle from "./LangToggle"
import { ModeToggle } from "./ModeToggle"
import { usePathname } from "next/navigation"

const links= [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/contact", label: "Contact" },
]
function Navbar() {
    const pathname= usePathname()
    return (
        <header className="bg-white dark:bg-background border-b border-border">
            <nav className="bg-white dark:bg-background border-b border-border max-w-7xl mx-auto flex items-center justify-between w-full p-4">
                {/* <div className="max-w-7xl mx-auto flex items-center justify-between w-full p-4"> */}
                    <h2 className="text-3xl font-bold text-primary">Aura Stays</h2>
                        <ul className="flex space-x-4">
                            {links.map((link) => {
                                const isActive= pathname === link.href || (pathname.startsWith(link.href) && link.href!=="/")
                                return (
                                    <li key={link.href}>
                                        <Link className={isActive ? "text-red-400" : "text-muted-foreground hover:text-primary"} href={link.href}>{link.label}</Link>
                                    </li>
                                )
                            })}
                        </ul>
                    <div className="flex items-center space-x-4">
                        <LangToggle/>
                        <ModeToggle/>
                    </div>
                {/* </div> */}
            </nav>
        </header>
    )
}

export default Navbar
