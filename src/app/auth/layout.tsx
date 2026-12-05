import Navbar from "@/features/auth/components/AuthNabvar";
import { ReactNode } from "react";

export const metadata = {
  title: {
    default: "Aura Stays - Auth",
    template: "Auth - %s",
  },
  description: "Aura Stays Auth Layout",
};

function layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <div className="max-w-7xl mx-auto flex-1 w-full py-10 px-4 sm:px-6 md:px-10 lg:px-35">
        {children}
      </div>
    </div>
  );
}

export default layout;
