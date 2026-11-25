import React from 'react'
import { ModeToggle } from './ModeToggle'

function Navbar() {
    return (
        <nav className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-800">
            <h2 className="text-xl font-bold text-primary">Aura Stays</h2>
            <div className="">
                <ModeToggle/>
            </div>
        </nav>
    )
}

export default Navbar
