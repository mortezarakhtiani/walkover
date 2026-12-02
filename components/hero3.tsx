
'use client';

import { useEffect, useState } from 'react';
import { User, Mouse, Menu, X } from 'lucide-react';
import { UserDropdownMenu } from '@/store/components/ui/user-dropdown-menu';

const navItems = [
    { label: 'خانه', href: '/' },
    { label: 'فروشگاه', href: '/landing_v2' },
    { label: 'کانال یوتیوب', href: '/youtube_channel' },
    { label: 'داستان های من', href: '/my_stories' },
];

export default function WalkoverHero() {
    const [horizontalPadding, setHorizontalPadding] = useState(80);
    const [menuOpen, setMenuOpen] = useState(false);

    // کنترل فاصله تصویر هنگام اسکرول
    useEffect(() => {
        const handleScroll = () => {
            const progress = Math.min(window.scrollY / 300, 1);
            setHorizontalPadding(24 + 74 * (1 - progress));
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // بستن منوی موبایل با کلید Escape
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    // جلوگیری از اسکرول صفحه هنگام باز بودن منو
    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [menuOpen]);

    // User Dropdown Trigger
    const accountTrigger = (
        <button
            type="button"
            aria-label="حساب کاربری"
            dir="rtl"
            className="
                flex items-center gap-2
                border-0 bg-transparent p-0
                font-pouran text-[17px] font-normal
                tracking-wide text-[#D0CDC5]
                transition-colors duration-300
                hover:!text-[#A7A49B]
                !outline-none
                !ring-0
                focus:!outline-none
                focus:!ring-0
                focus-visible:!outline-none
                focus-visible:!ring-0
                focus-visible:!ring-offset-0
                active:!outline-none
                active:!ring-0
            "
        >
            <User className="size-[17px] shrink-0" />
            <span className="font-pouran">حساب کاربری</span>
        </button>
    );

    return (
        <div className="relative min-h-screen w-full bg-[#111316]">

            {/* Header */}
            <header
                className="
                    sticky top-4 z-50 mb-2 mx-6
                    flex w-auto items-center justify-between
                    rounded-2xl px-5 py-5
                    md:px-20 md:py-6
                    backdrop-blur-xl
                "
            >
                {/* Desktop Navigation */}
                <nav
                    aria-label="ناوبری اصلی"
                    className="hidden md:block"
                >
                    <ul
                        className="
                            flex items-center gap-3
                            font-pouran text-[18px] font-normal
                            tracking-wide text-white
                        "
                    >
                        {navItems.map((item, index) => (
                            <li
                                key={item.href}
                                className="flex items-center"
                            >
                                <a
                                    href={item.href}
                                    className="
                                        font-pouran text-[#D0CDC5]
                                        transition-colors duration-300
                                        hover:!text-[#A7A49B]
                                    "
                                >
                                    {item.label}

                                    {index === navItems.length - 1 && (
                                        <span className="text-white/50">
                                            .
                                        </span>
                                    )}
                                </a>

                                {index < navItems.length - 1 && (
                                    <span className="text-white/70">
                                        ،
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    aria-label="باز کردن منو"
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setMenuOpen(true)}
                    className="
                        flex size-10 items-center justify-center
                        text-white
                        md:hidden
                    "
                >
                    <Menu size={27} strokeWidth={1.5} />
                </button>

                {/* Account */}
                <div className="shrink-0">
                    <UserDropdownMenu trigger={accountTrigger} />
                </div>
            </header>

            {/* Mobile Fullscreen-style Menu */}
            <div
                id="mobile-navigation"
                aria-hidden={!menuOpen}
                className={`
                    fixed inset-x-0 top-0 z-[100]
                    overflow-hidden
                    bg-black
                    transition-[height,opacity] duration-500
                    ease-[cubic-bezier(0.22,1,0.36,1)]
                    ${
                        menuOpen
                            ? 'visible h-[56vh] min-h-[420px] opacity-100'
                            : 'invisible h-0 opacity-0'
                    }
                `}
            >
                {/* Ambient Green Glow */}
                <div
                    className="
                        pointer-events-none absolute inset-0
                        bg-[radial-gradient(ellipse_at_55%_75%,rgba(0,55,25,0.20),transparent_65%)]
                    "
                />

                {/* Menu Header */}
                <div className="absolute right-7 top-10 z-20 md:right-20">
                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        aria-label="بستن منو"
                        className="flex size-8 items-center justify-center text-white"
                    >
                        <X size={25} strokeWidth={1.5} />
                    </button>
                </div>

                {/* Mobile Navigation Links */}
                <nav
                    aria-label="منوی موبایل"
                    className="relative z-10 px-7 pt-24 md:px-20"
                >
                    <ul className="flex flex-col items-start gap-[18px]">
                        {navItems.map((item, index) => (
                            <li
                                key={item.href}
                                className={`
                                    transition-all duration-500
                                    ${
                                        menuOpen
                                            ? 'translate-y-0 opacity-100'
                                            : 'translate-y-5 opacity-0'
                                    }
                                `}
                                style={{
                                    transitionDelay: menuOpen
                                        ? `${100 + index * 70}ms`
                                        : '0ms',
                                }}
                            >
                                <a
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    tabIndex={menuOpen ? 0 : -1}
                                    className="
                                        block font-pouran
                                        text-[30px] leading-tight
                                        tracking-tight text-white
                                        transition-colors duration-300
                                        hover:text-white/60
                                    "
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Main Hero */}
            <main
                className="box-border h-screen w-full pt-2"
                style={{
                    paddingLeft: `${horizontalPadding}px`,
                    paddingRight: `${horizontalPadding}px`,
                    transition: 'padding 50ms linear',
                    backgroundColor: '#111316',
                }}
            >
                <div
                    className="relative h-full w-full rounded-2xl"
                    style={{
                        backgroundImage: "url('/images/Vintage.png')",
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                    }}
                >
                    <iframe
                        src="/walkover-hero-light.html"
                        title="Walkover Hero"
                        className="relative z-10 block h-full w-full border-0"
                        style={{
                            backgroundColor: 'transparent',
                            borderRadius: 'inherit',
                        }}
                    />
                </div>
            </main>

            {/* Scroll Down Indicator */}
            <div
                className="
                    pointer-events-none select-none
                    absolute bottom-20 left-1/2 z-20
                    flex -translate-x-1/2
                    flex-col items-center gap-2
                    text-white/60
                "
            >
                <div className="flex flex-col items-center animate-[scrollHint_2s_ease-in-out_infinite]">
                    <Mouse
                        className="mb-2 h-7 w-7"
                        strokeWidth={1.3}
                    />

                    <span className="text-[10px] uppercase tracking-[0.3em]">
                        Scroll Down
                    </span>

                    <span className="mt-1 h-10 w-px bg-gradient-to-b from-white/60 to-transparent" />
                </div>
            </div>

        </div>
    );
}
