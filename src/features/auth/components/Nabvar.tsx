import { ModeToggle } from './ModeToggle'
import LangToggle from './LangToggle'

async function Navbar() {
    return (
        <nav className="bg-white dark:bg-background border-b border-border">
            <div className="max-w-7xl mx-auto flex items-center justify-between w-full p-4">
                <h2 className="text-3xl font-bold text-primary">Aura Stays</h2>
                <div className="flex items-center space-x-4">
                    <LangToggle/>
                    <ModeToggle/>
                </div>
            </div>
        </nav>
    )
}

export default Navbar
