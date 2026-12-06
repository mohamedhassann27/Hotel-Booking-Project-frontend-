import Navbar from "@/components/shared/Navbar";
import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
    title:{
        default: "Aura Stays",
        template: "Aura Stays - %s"
    },
    description: "Aura Stays Main Layout",  
}

export default function layout({ children }: { children: ReactNode }) {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <Navbar />
            {children}
        </div>
    );
}
