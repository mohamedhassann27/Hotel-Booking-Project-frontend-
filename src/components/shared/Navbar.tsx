"use client";

import { Book, Menu, Sunset, Trees, Zap } from "lucide-react";
import { cn } from "cn";
import logo from "@/assets/logo.svg";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger,} from "@/components/ui/navigation-menu";
import Image from "next/image";
import Link from "next/link";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,} from "@/components/ui/sheet";
import LangToggle from "./LangToggle";
import { ModeToggle } from "./ModeToggle";


interface MenuItem {
  title: string;
  href: string;
  description?: string;
  icon?: React.ReactNode;
  items?: MenuItem[];
}

interface NavbarProps {
  className?: string;
  menu: MenuItem[];
  auth: {
    login: {
      title: string;
      href: string;
    };
    signup: {
      title: string;
      href: string;
    };
  };
}

const defaultProps: NavbarProps = {
  menu: [
    { title: "Home", href: "/" },
    {
      title: "Hotels",
      href: "/hotels",
      items: [
        {
          title: "Blog",
          description: "The latest industry news, updates, and info",
          icon: <Book className="size-5 shrink-0" />,
          href: "#",
        },
        {
          title: "Company",
          description: "Our mission is to innovate and empower the world",
          icon: <Trees className="size-5 shrink-0" />,
          href: "#",
        },
        {
          title: "Careers",
          description: "Browse job listing and discover our workspace",
          icon: <Sunset className="size-5 shrink-0" />,
          href: "#",
        },
        {
          title: "Support",
          description:
            "Get in touch with our support team or visit our community forums",
          icon: <Zap className="size-5 shrink-0" />,
          href: "#",
        },
      ],
    },
    { title: "About Us", href: "/About Us" },
    { title: "My Bookings", href: "/my-bookings" },
  ],
  auth: {
    login: { title: "Login", href: "/auth/login" },
    signup: { title: "Join Us", href: "/auth/register" },
  },
};

const Navbar = ({ className, ...props }: Partial<NavbarProps>) => {
  const { menu, auth } = {
    ...defaultProps,
    ...props,
  };

  return (
    <header className={cn("py-2.5 bg-white", className)}>
      <div className="container mx-auto">
        <nav className="hidden grid-cols-[1fr_auto_1fr] items-center justify-center lg:grid max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-2 justify-self-start">
            <Image src={logo} height={50} className="object-contain" alt="logo" priority />
          </Link>
          <NavigationMenu className="justify-self-center">
            <NavigationMenuList className="flex gap-2.5">
              {menu.map((item) => renderMenuItem(item))}
            </NavigationMenuList>
          </NavigationMenu>
          <div className="flex items-center gap-8 justify-self-end">
            <div className="flex items-center gap-3">
                <ModeToggle/>
                <LangToggle />
            </div>
            <div className="flex items-center gap-2.5">
                <Button asChild variant="outline" className="py-2 px-3 text-md">
                    <a href={auth.login.href}>{auth.login.title}</a>
                </Button>
                <Button asChild className="py-2 px-3 text-md">
                    <a href={auth.signup.href}>{auth.signup.title}</a>
                </Button>
            </div>
          </div>
        </nav>

        <div className="block lg:hidden px-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src={logo}
                height={50}
                width={120}
                className="object-contain dark:invert"
                alt="logo"
              />
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <Link href="/" className="flex items-center gap-2">
                      <Image
                        // width={50}
                        height={42}
                        src={logo}
                        className="dark:invert"
                        alt="logo"
                      />
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 p-4">
                  <Accordion
                    type="single"
                    className="flex w-full flex-col gap-4"
                  >
                    {menu.map((item) => renderMobileMenuItem(item))}
                  </Accordion>

                  <div className="flex flex-col gap-3">
                    <Button asChild variant="outline">
                      <a href={auth.login.href}>{auth.login.title}</a>
                    </Button>
                    <Button asChild>
                      <a href={auth.signup.href}>{auth.signup.title}</a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

const renderMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <NavigationMenuItem key={item.title} className="py-2">
        <NavigationMenuTrigger className="text-md">
          {item.title}
        </NavigationMenuTrigger>
        <NavigationMenuContent className="text-popover-foreground">
          {item.items.map((subItem) => (
            <NavigationMenuLink asChild key={subItem.title} className="w-80">
              <SubMenuLink item={subItem} />
            </NavigationMenuLink>
          ))}
        </NavigationMenuContent>
      </NavigationMenuItem>
    );
  }

  return (
    <NavigationMenuItem key={item.title}>
      <NavigationMenuLink
        href={item.href}
        className="group inline-flex  w-max items-center justify-center rounded-md px-4 py-2 text-md font-medium transition-colors hover:bg-muted hover:text-accent-foreground"
      >
        {item.title}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
};

const renderMobileMenuItem = (item: MenuItem) => {
  if (item.items) {
    return (
      <AccordionItem key={item.title} value={item.title} className="border-b-0">
        <AccordionTrigger className="text-md py-0 font-semibold hover:no-underline">
          {item.title}
        </AccordionTrigger>
        <AccordionContent className="mt-2">
          {item.items.map((subItem) => (
            <SubMenuLink key={subItem.title} item={subItem} />
          ))}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <a key={item.title} href={item.href} className="text-md font-semibold">
      {item.title}
    </a>
  );
};

const SubMenuLink = ({ item }: { item: MenuItem }) => {
  return (
    <a
      className="flex min-w-80 flex-row gap-4 rounded-md p-3 leading-none no-underline transition-colors outline-none select-none hover:bg-muted hover:text-accent-foreground"
      href={item.href}
    >
      <div className="text-foreground">{item.icon}</div>
      <div>
        <div className="text-sm font-semibold">{item.title}</div>
        {item.description && (
          <p className="text-sm leading-snug text-muted-foreground">
            {item.description}
          </p>
        )}
      </div>
    </a>
  );
};

export default Navbar;
