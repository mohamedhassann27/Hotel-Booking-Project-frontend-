import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { Toaster } from "sonner";
import {NextIntlClientProvider} from 'next-intl';
import { getLocale } from "next-intl/server";
import Navbar from "@/components/shared/Navbar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const instant = false;

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Discover your perfect stay with Aura Stays.",
};


export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale= await getLocale()

  return (
    <html
      lang={locale}
      dir= {locale === 'en' ? 'ltr' : 'rtl'}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextIntlClientProvider>
              {children}
          </NextIntlClientProvider>
        </ThemeProvider>
        <Toaster/>
      </body>
    </html>
  );
}
