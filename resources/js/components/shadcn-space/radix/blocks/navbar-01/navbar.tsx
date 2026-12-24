'use client';

import { useState, useEffect, useCallback } from 'react';
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetTitle,
    SheetClose,
} from '@/components/ui/sheet';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuContent,
} from '@/components/ui/navigation-menu';
import {
    Collapsible,
    CollapsibleTrigger,
    CollapsibleContent,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import Logo from '@/assets/logo/logo';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { Link } from '@inertiajs/react';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { company } from '@/data/site';
import {
    defaultNavigationData,
    type NavigationSection,
} from './navigation-data';

type NavbarProps = {
    navigationData?: NavigationSection[];
    className?: string;
};

const CollaborateButton = ({
    className,
    href,
    label,
}: {
    className?: string;
    href: string;
    label: string;
}) => (
    <Button
        asChild
        className={cn(
            'group relative h-10 w-fit cursor-pointer overflow-hidden rounded-full p-1 ps-4 pe-12 text-sm font-medium transition-all duration-500 hover:bg-primary/80 hover:ps-12 hover:pe-4',
            className,
        )}
    >
        <Link href={href}>
            <span className="relative z-10 transition-all duration-500">
                {label}
            </span>
            <span className="absolute right-1 flex h-8 w-8 items-center justify-center rounded-full bg-background text-foreground transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
                <ArrowUpRight size={16} />
            </span>
        </Link>
    </Button>
);

/**
 * Active desktop menu item: a grey pill, darker than the menu background. Hover, focus
 * (the clicked link keeps focus) and an open dropdown must not reset it to the base colour.
 */
const activeItemClass =
    'bg-foreground/10 text-foreground hover:bg-foreground/10 hover:text-foreground focus:bg-foreground/10 focus:text-foreground data-[state=open]:bg-foreground/10 data-[state=open]:text-foreground';

export default function Navbar({
    navigationData = defaultNavigationData,
    className,
}: NavbarProps) {
    const { currentUrl } = useCurrentUrl();
    const isActive = (item: NavigationSection): boolean => {
        if (item.href) {
            return item.href === '/'
                ? currentUrl === '/'
                : currentUrl.startsWith(item.href);
        }

        return !!item.children?.some(
            (child) => child.href && currentUrl.startsWith(child.href),
        );
    };
    const [sticky, setSticky] = useState(false);
    const [isOpen, setIsOpen] = useState(false);

    const handleScroll = useCallback(() => {
        setSticky(window.scrollY >= 50);
    }, []);

    const handleResize = useCallback(() => {
        if (window.innerWidth >= 768) setIsOpen(false);
    }, []);

    useEffect(() => {
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, [handleScroll, handleResize]);

    return (
        <>
            {/* Spacer to prevent content from jumping under fixed header */}
            <div className="h-20 w-full" aria-hidden="true" />

            <motion.header
                initial={{ opacity: 0, y: -32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
                className={cn(
                    'pointer-events-none fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-center px-4',
                    className,
                )}
            >
                <div
                    className={cn(
                        'pointer-events-auto flex h-fit w-full max-w-6xl items-center justify-between gap-3.5 rounded-full p-2.5 transition-all duration-300 lg:gap-6',
                        sticky
                            ? 'border border-border/50 bg-background/80 shadow-lg shadow-black/5 backdrop-blur-lg dark:shadow-white/5'
                            : 'border border-transparent bg-transparent',
                    )}
                >
                    {/* Logo */}
                    <div>
                        <Link href="/">
                            <Logo className="gap-3" />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div>
                        <NavigationMenu
                            viewport={false}
                            className="rounded-full bg-muted p-0.5 max-lg:hidden"
                        >
                            <NavigationMenuList className="flex gap-0">
                                {navigationData.map((navItem) =>
                                    navItem.children &&
                                    navItem.children.length > 0 ? (
                                        <NavigationMenuItem
                                            key={navItem.title}
                                            className="relative"
                                        >
                                            <NavigationMenuTrigger
                                                className={cn(
                                                    'h-auto cursor-pointer rounded-full border-none bg-transparent px-2 py-2 text-sm font-medium tracking-normal text-muted-foreground shadow-none transition outline-none hover:bg-background hover:text-foreground hover:shadow-xs hover:outline-border focus:bg-background focus-visible:ring-0 data-[state=open]:bg-background data-[state=open]:text-foreground lg:px-4',
                                                    isActive(navItem)
                                                        ? activeItemClass
                                                        : '',
                                                )}
                                            >
                                                {navItem.title}
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent className="z-50 grid w-[360px] grid-cols-1 gap-2.5 rounded-2xl border border-border/80 bg-popover/95 p-3.5 shadow-2xl backdrop-blur-md md:left-1/2 md:w-[620px] md:-translate-x-1/2 md:grid-cols-2">
                                                {navItem.children.map(
                                                    (subItem) => (
                                                        <NavigationMenuLink
                                                            asChild
                                                            key={subItem.title}
                                                            className="!flex !flex-row items-start p-3"
                                                        >
                                                            <Link
                                                                href={
                                                                    subItem.href ||
                                                                    '#'
                                                                }
                                                                className="group/item !flex !flex-row items-start gap-3.5 rounded-xl p-3 transition-all duration-200 outline-none hover:bg-muted focus:bg-muted"
                                                            >
                                                                {subItem.icon && (
                                                                    <div className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                                        <subItem.icon className="size-5" />
                                                                    </div>
                                                                )}
                                                                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                                                    <div className="flex items-center justify-between text-sm leading-tight font-semibold text-foreground transition-colors group-hover/item:text-primary">
                                                                        <span>
                                                                            {
                                                                                subItem.title
                                                                            }
                                                                        </span>
                                                                        <ArrowUpRight className="ml-1 size-3.5 shrink-0 text-primary opacity-0 transition-opacity group-hover/item:opacity-100" />
                                                                    </div>
                                                                    {subItem.description && (
                                                                        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                                                                            {
                                                                                subItem.description
                                                                            }
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </Link>
                                                        </NavigationMenuLink>
                                                    ),
                                                )}
                                            </NavigationMenuContent>
                                        </NavigationMenuItem>
                                    ) : (
                                        <NavigationMenuItem key={navItem.title}>
                                            <NavigationMenuLink
                                                asChild
                                                className={cn(
                                                    'rounded-full px-2 py-2 text-sm font-medium tracking-normal text-muted-foreground outline outline-transparent transition hover:bg-background hover:text-foreground hover:shadow-xs hover:outline-border lg:px-4',
                                                    isActive(navItem)
                                                        ? activeItemClass
                                                        : '',
                                                )}
                                            >
                                                <Link
                                                    href={navItem.href || '#'}
                                                >
                                                    {navItem.title}
                                                </Link>
                                            </NavigationMenuLink>
                                        </NavigationMenuItem>
                                    ),
                                )}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    {/* Desktop CTA */}
                    <div className="flex items-center gap-3">
                        <CollaborateButton
                            className="hidden lg:flex"
                            href="/contacts"
                            label="Kapcsolat"
                        />

                        <div className="lg:hidden">
                            <Sheet open={isOpen} onOpenChange={setIsOpen}>
                                <SheetTrigger id="mobile-menu-trigger">
                                    <span className="block rounded-full border border-border p-2">
                                        <Menu width={20} height={20} />
                                        <span className="sr-only">Menu</span>
                                    </span>
                                </SheetTrigger>

                                <SheetContent
                                    showCloseButton={false}
                                    side="right"
                                    className="w-full border-l-0 p-0 sm:w-96"
                                >
                                    <div className="flex items-center justify-between p-6">
                                        <Link href="/">
                                            <Logo className="gap-2" />
                                        </Link>
                                        <SheetClose id="mobile-menu-close">
                                            <span className="block rounded-full border border-border p-2.5">
                                                <X width={16} height={16} />
                                            </span>
                                        </SheetClose>
                                    </div>

                                    <div className="flex flex-col gap-12 overflow-y-auto px-6 pb-6">
                                        <div className="flex flex-col gap-8">
                                            <SheetTitle className="sr-only">
                                                Menu
                                            </SheetTitle>
                                            <NavigationMenu
                                                orientation="vertical"
                                                className="w-full flex-none items-start"
                                            >
                                                <NavigationMenuList className="flex w-full flex-col items-start gap-3">
                                                    {navigationData.map(
                                                        (item) =>
                                                            item.children &&
                                                            item.children
                                                                .length > 0 ? (
                                                                <Collapsible
                                                                    key={
                                                                        item.title
                                                                    }
                                                                    className="w-full"
                                                                >
                                                                    <CollapsibleTrigger className="group/trigger flex w-full cursor-pointer items-center justify-between py-1 text-2xl font-semibold tracking-tight text-muted-foreground transition-all hover:text-foreground">
                                                                        <span className="flex items-center">
                                                                            <div
                                                                                className={cn(
                                                                                    'h-0.5 overflow-hidden bg-primary transition-all duration-300',
                                                                                    isActive(
                                                                                        item,
                                                                                    )
                                                                                        ? 'mr-2 w-4 opacity-100'
                                                                                        : 'w-0 opacity-0 group-hover/trigger:mr-2 group-hover/trigger:w-4 group-hover/trigger:opacity-100',
                                                                                )}
                                                                            />
                                                                            {
                                                                                item.title
                                                                            }
                                                                        </span>
                                                                        <ChevronDown className="size-5 transition-transform duration-200 group-data-[state=open]/trigger:rotate-180" />
                                                                    </CollapsibleTrigger>
                                                                    <CollapsibleContent className="flex flex-col gap-1.5 pt-2 pl-2">
                                                                        {item.children.map(
                                                                            (
                                                                                subItem,
                                                                            ) => (
                                                                                <Link
                                                                                    key={
                                                                                        subItem.title
                                                                                    }
                                                                                    href={
                                                                                        subItem.href ||
                                                                                        '#'
                                                                                    }
                                                                                    onClick={() =>
                                                                                        setIsOpen(
                                                                                            false,
                                                                                        )
                                                                                    }
                                                                                    className="group/sub !flex !flex-row items-start gap-3.5 rounded-xl px-3 py-2.5 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
                                                                                >
                                                                                    {subItem.icon && (
                                                                                        <div className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                                                                            <subItem.icon className="size-4.5" />
                                                                                        </div>
                                                                                    )}
                                                                                    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                                                                                        <span className="text-sm font-semibold transition-colors group-hover/sub:text-primary">
                                                                                            {
                                                                                                subItem.title
                                                                                            }
                                                                                        </span>
                                                                                        {subItem.description && (
                                                                                            <span className="line-clamp-2 text-xs text-muted-foreground/80">
                                                                                                {
                                                                                                    subItem.description
                                                                                                }
                                                                                            </span>
                                                                                        )}
                                                                                    </div>
                                                                                </Link>
                                                                            ),
                                                                        )}
                                                                    </CollapsibleContent>
                                                                </Collapsible>
                                                            ) : (
                                                                <NavigationMenuItem
                                                                    key={
                                                                        item.title
                                                                    }
                                                                >
                                                                    <NavigationMenuLink
                                                                        asChild
                                                                        className={cn(
                                                                            'group/nav flex items-center p-0 text-2xl font-semibold tracking-tight transition-all hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-[state=open]:bg-transparent',
                                                                            isActive(
                                                                                item,
                                                                            )
                                                                                ? 'text-primary'
                                                                                : 'text-muted-foreground hover:translate-x-2 hover:text-foreground',
                                                                        )}
                                                                    >
                                                                        <Link
                                                                            href={
                                                                                item.href ||
                                                                                '#'
                                                                            }
                                                                            onClick={() =>
                                                                                setIsOpen(
                                                                                    false,
                                                                                )
                                                                            }
                                                                        >
                                                                            <div
                                                                                className={cn(
                                                                                    'h-0.5 overflow-hidden bg-primary transition-all duration-300',
                                                                                    isActive(
                                                                                        item,
                                                                                    )
                                                                                        ? 'mr-2 w-4 opacity-100'
                                                                                        : 'w-0 opacity-0 group-hover/nav:mr-2 group-hover/nav:w-4 group-hover/nav:opacity-100',
                                                                                )}
                                                                            />
                                                                            {
                                                                                item.title
                                                                            }
                                                                        </Link>
                                                                    </NavigationMenuLink>
                                                                </NavigationMenuItem>
                                                            ),
                                                    )}
                                                </NavigationMenuList>
                                            </NavigationMenu>

                                            <div className="flex w-fit flex-col gap-3">
                                                <CollaborateButton
                                                    href="/contacts"
                                                    label="Kapcsolat"
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-auto flex flex-col gap-2 text-sm text-muted-foreground">
                                            <a
                                                href={`mailto:${company.email}`}
                                                className="hover:text-foreground"
                                            >
                                                {company.email}
                                            </a>
                                            <a
                                                href={company.phoneHref}
                                                className="hover:text-foreground"
                                            >
                                                {company.phone}
                                            </a>
                                            <p className="pt-2">
                                                © {new Date().getFullYear()}{' '}
                                                Paksi Informatika
                                            </p>
                                        </div>
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                    </div>
                </div>
            </motion.header>
        </>
    );
}
