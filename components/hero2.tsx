'use client';

import {useEffect, useRef, useState} from 'react';

import {
    motion,
    useMotionValue,
    useSpring,
    useTransform,
    useReducedMotion,
} from 'framer-motion';

import {Button} from '@/components/ui/button';
import {UserDropdownMenu} from '@/store/components/ui/user-dropdown-menu';
import {WordRotate} from '@/components/magicui/word-rotate';
import {User} from 'lucide-react';

const ease = [0.22, 1, 0.36, 1] as const;

const Hero = () => {
    const reduceMotion = useReducedMotion();
    const stageRef = useRef<HTMLDivElement>(null);

    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const media = window.matchMedia('(min-width: 640px)');

        const update = () => setIsDesktop(media.matches);

        update();
        media.addEventListener('change', update);

        return () => media.removeEventListener('change', update);
    }, []);

    const motionDisabled = Boolean(reduceMotion);

    /* Desktop Parallax */

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, {
        stiffness: 55,
        damping: 22,
        mass: 0.7,
    });

    const smoothY = useSpring(mouseY, {
        stiffness: 55,
        damping: 22,
        mass: 0.7,
    });

    const imageX = useTransform(smoothX, [-1, 1], [-12, 12]);
    const imageY = useTransform(smoothY, [-1, 1], [-8, 8]);

    /* Desktop Flashlight */


    /* Desktop Flashlight */

    useEffect(() => {
        const el = stageRef.current;

        if (!el || !isDesktop) return;

        let {width, height} = el.getBoundingClientRect();

        const setVars = (x: number, y: number, r: number) => {
            el.style.setProperty('--x', `${x}px`);
            el.style.setProperty('--y', `${y}px`);
            el.style.setProperty('--r', `${r}px`);
        };

        const radius = () => Math.max(170, Math.min(width, height) * 0.36);

        const hideFlashlight = () => {
            el.classList.remove('flashlight-active');
        };

        const showFlashlight = () => {
            el.classList.add('flashlight-active');
        };

        if (reduceMotion) {
            hideFlashlight();
            return;
        }

        let cur = {x: 0, y: 0};
        let target = {x: 0, y: 0};
        let raf = 0;
        let onScreen = true;

        const tick = () => {
            const dx = target.x - cur.x;
            const dy = target.y - cur.y;

            cur.x += dx * 0.2;
            cur.y += dy * 0.2;

            setVars(cur.x, cur.y, radius());

            if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) {
                raf = requestAnimationFrame(tick);
            } else {
                cur = {...target};
                setVars(cur.x, cur.y, radius());
                raf = 0;
            }
        };

        const schedule = () => {
            if (onScreen && !raf) {
                raf = requestAnimationFrame(tick);
            }
        };

        const onMove = (e: PointerEvent) => {
            if (e.pointerType === 'touch') return;

            const rect = el.getBoundingClientRect();

            target = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
            };

            showFlashlight();
            schedule();
        };

        const onLeave = () => {
            hideFlashlight();

            if (raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        };

        const onBlur = () => {
            hideFlashlight();

            if (raf) {
                cancelAnimationFrame(raf);
                raf = 0;
            }
        };

        const onFocus = () => {
            hideFlashlight();
        };

        const onResize = () => {
            ({width, height} = el.getBoundingClientRect());
            hideFlashlight();
        };

        const observer = new IntersectionObserver(([entry]) => {
            onScreen = entry.isIntersecting;

            if (!onScreen) {
                hideFlashlight();

                if (raf) {
                    cancelAnimationFrame(raf);
                    raf = 0;
                }
            }
        });

        observer.observe(el);

        el.addEventListener('pointermove', onMove, {passive: true});
        el.addEventListener('pointerleave', onLeave);
        window.addEventListener('blur', onBlur);
        window.addEventListener('focus', onFocus);
        window.addEventListener('resize', onResize, {passive: true});

        hideFlashlight();

        return () => {
            if (raf) cancelAnimationFrame(raf);

            observer.disconnect();

            el.removeEventListener('pointermove', onMove);
            el.removeEventListener('pointerleave', onLeave);
            window.removeEventListener('blur', onBlur);
            window.removeEventListener('focus', onFocus);
            window.removeEventListener('resize', onResize);
        };
    }, [reduceMotion, isDesktop]);


    /* Rotating Words */

    const words = [
        'خاطرات ترسناک',
        'بازی رو میزی',
        'فروشگاه',
    ];

    /* Account Trigger */


    const accountTrigger = (
        <button
            type="button"
            aria-label="حساب کاربری"
            dir="rtl"
            className="
            h-12
            flex items-center justify-center gap-2
            rounded-full
            border border-border
            bg-black/40
            px-5
            text-[16px] font-medium
            text-[#EFE6D4]
            backdrop-blur-xl
            transition-all duration-300
            hover:bg-black/70
        "
        >
            <User className="size-[18px] shrink-0"/>
            <span>حساب کاربری</span>
        </button>
    );

    return (
        <section className="relative isolate w-full overflow-hidden bg-black text-white">

            <div
                ref={stageRef}
                className="
                    relative
                    h-[100svh]
                    min-h-[600px]
                    w-full
                    overflow-hidden
                    sm:min-h-[680px]
                "
            >

                {/* Background Image */}

                <motion.div
                    initial={motionDisabled ? false : {opacity: 0, scale: 1.1}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{
                        duration: motionDisabled ? 0 : 2,
                        ease,
                    }}
                    className="absolute inset-0"
                >
                    <motion.img
                        src="/images/background4.jpg"
                        alt=""
                        aria-hidden="true"
                        draggable={false}
                        style={{
                            x: isDesktop ? imageX : 0,
                            y: isDesktop ? imageY : 0,
                            scale: isDesktop ? 1.045 : 1,
                        }}
                        className="
                            absolute inset-0
                            h-full w-full
                            object-cover
                            object-[center_45%]
                            sm:-inset-[2%]
                            sm:h-[104%] sm:w-[104%]
                            sm:object-center
                        "
                    />

                    {/* Desktop Flashlight Image */}

                    {isDesktop && (
                        <motion.img
                            src="/images/background4.jpg"
                            alt=""
                            aria-hidden="true"
                            draggable={false}
                            style={{
                                x: imageX,
                                y: imageY,
                                scale: 1.045,
                            }}
                            className="
                                flash-lit
                                absolute -inset-[2%]
                                h-[104%] w-[104%]
                                object-cover object-center
                                [filter:brightness(1.6)_contrast(1.1)_saturate(0.9)]
                            "
                        />
                    )}

                    {/* Desktop Flashlight Glow */}

                    {isDesktop && (
                        <div
                            className="flash-glow absolute inset-0"
                            aria-hidden="true"
                        />
                    )}
                </motion.div>

                {/* Cinematic Overlay */}

                <div className="pointer-events-none absolute inset-0 bg-black/20"/>

                {/* Top Fade */}

                <div
                    className="
                        pointer-events-none absolute inset-x-0 top-0
                        h-[25%]
                        bg-gradient-to-b from-black/65 via-black/20 to-transparent
                    "
                />

                {/* Desktop Vignette */}

                {isDesktop && (
                    <div
                        className="
                            pointer-events-none absolute inset-0
                            bg-[radial-gradient(ellipse_at_center,transparent_15%,rgba(0,0,0,0.65)_100%)]
                        "
                    />
                )}

                {/* Desktop Atmospheric Light */}

                {isDesktop && (
                    <>
                        <motion.div
                            aria-hidden="true"
                            animate={
                                reduceMotion
                                    ? {opacity: 0.14}
                                    : {
                                        opacity: [0.08, 0.2, 0.08],
                                        x: ['-5%', '8%', '-5%'],
                                    }
                            }
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="
                                pointer-events-none absolute
                                -left-[20%] top-[10%]
                                h-[65%] w-[65%] rounded-full
                            "
                        />

                        <motion.div
                            aria-hidden="true"
                            animate={
                                reduceMotion
                                    ? {opacity: 0.12}
                                    : {
                                        opacity: [0.08, 0.22, 0.08],
                                        scale: [1, 1.16, 1],
                                    }
                            }
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className="
                                pointer-events-none absolute
                                -right-[15%] top-[15%]
                                h-[60%] w-[60%] rounded-full
                            "
                        />
                    </>
                )}

                {/* Bottom Gradients */}

                <div
                    className="
                        pointer-events-none absolute inset-x-0 bottom-0
                        h-[55%]
                        bg-gradient-to-t from-black to-transparent
                    "
                />

                <div
                    className="
                        pointer-events-none absolute inset-x-0 bottom-0
                        h-[48%]
                        bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.18)_20%,rgba(0,0,0,0.62)_52%,#000_88%)]
                    "
                />

                {/* Desktop Account */}

                <motion.div
                    initial={motionDisabled ? false : {opacity: 0, scale: 0.85}}
                    animate={{opacity: 1, scale: 1}}
                    transition={{
                        duration: motionDisabled ? 0 : 0.65,
                        delay: motionDisabled ? 0 : 0.4,
                        ease,
                    }}
                    className="
                        absolute left-4 top-4 z-30
                        hidden sm:left-6 sm:top-6 sm:block
                    "
                >
                    <UserDropdownMenu trigger={accountTrigger}/>
                </motion.div>

                {/* Mobile Account */}

                <div className="absolute right-4 top-4 z-30 sm:hidden">
                    <UserDropdownMenu trigger={accountTrigger}/>
                </div>


                {/* Hero Navigation - Desktop */}

                <nav
                    aria-label="ناوبری اصلی"
                    className="absolute right-6 top-6 z-30 hidden sm:flex items-center gap-2 font-sans"
                    dir="rtl"
                >
                    <button
                        type="button"
                        className="h-12 flex items-center justify-center gap-2 rounded-full border border-border bg-black/40 px-5 text-[16px] font-medium font-sans text-[#EFE6D4] transition-all duration-300 hover:bg-black/70 "
                    >
                        <img
                            src="/icons/youtube_horror_animation.svg"
                            alt=""
                            width={32}
                            height={32}
                            className="h-8 w-8 shrink-0 object-contain translate-y-[4px]"
                            draggable={false}
                        />
                        <span>کانال یوتیوب</span>
                    </button>

                    <button
                        type="button"
                        className="h-12 flex items-center justify-center rounded-full border border-border bg-black/40 px-5 text-[16px] font-medium font-sans text-[#EFE6D4] transition-all duration-300 hover:bg-black/70 "
                    >
                        <span>فروشگاه</span>
                    </button>

                    <button
                        type="button"
                        className=" h-12 flex items-center justify-center rounded-full border border-border bg-black/40 px-5 text-[16px] font-medium font-sans text-[#EFE6D4] transition-all duration-300 hover:bg-black/70 "
                    >
                        <span>داستان‌های من</span>
                    </button>
                </nav>

                {/* Main Content */}

                <div
                    className="
                        relative z-10
                        flex h-full w-full
                        items-center justify-center

                    "
                >
                    <div
                        className="mx-auto w-full max-w-5xl text-center"
                        style={{
                            transform: isDesktop ? 'translateY(0px)' : 'translateY(120px)',
                        }}
                    >

                        {/* Welcome */}

                        <motion.div
                            initial={motionDisabled ? false : {opacity: 0, y: 12, filter: 'blur(5px)'}}
                            animate={{
                                opacity: 1,
                                y: 0,
                                filter: 'blur(0px)',
                            }}
                            transition={{
                                duration: motionDisabled ? 0 : 1.2,
                                delay: motionDisabled ? 0 : 0.5,
                                ease,
                            }}
                            className="mb-6 flex items-center justify-center gap-3 sm:mb-8"
                        >
    <span
        className="
            h-px w-8 bg-gradient-to-l
            from-white/50 to-transparent sm:w-14
        "
    />

                            <span
                                className="
            font-cinzel
            text-xs font-semibold
            tracking-[0.35em]
            text-white/55
            sm:text-[23px]
        "
                            >
        WELCOME TO
    </span>

                            <span
                                className="
            h-px w-8 bg-gradient-to-r
            from-white/50 to-transparent sm:w-14
        "
                            />
                        </motion.div>

                        {/* Logo */}

                        {/* Logo */}

                        {/* Logo */}

                        <motion.div
                            initial={motionDisabled ? false : {y: 12}}
                            animate={{y: 0}}
                            transition={{
                                duration: motionDisabled ? 0 : 0.9,
                                delay: motionDisabled ? 0 : 0.5,
                                ease,
                            }}
                            className="mb-6 flex items-center justify-center sm:mb-8"
                            style={{
                                position: 'relative',
                                isolation: 'isolate',
                            }}
                        >
                            {/* Main Logo */}

                            <motion.img
                                src="/icons/walkover.svg"
                                alt="WALKOVER"
                                width={260}
                                height={65}
                                draggable={false}
                                className="h-auto w-[290px] sm:w-[320px]"
                                initial={motionDisabled ? false : {opacity: 0, filter: 'blur(8px)'}}
                                animate={
                                    motionDisabled
                                        ? {opacity: 1, filter: 'blur(0px)'}
                                        : {
                                            opacity: [0, 1, 0.85, 1, 0.15, 1, 0.7, 1, 0.9, 1],
                                            filter: [
                                                'blur(8px)',
                                                'blur(0px)',
                                                'blur(0px)',
                                                'blur(0px)',
                                                'blur(2px)',
                                                'blur(0px)',
                                                'blur(1px)',
                                                'blur(0px)',
                                                'blur(0px)',
                                                'blur(0px)',
                                            ],
                                            x: [0, 0, 0, -1, 2, -1, 0, 0, 0, 0],
                                            scale: [0.98, 1, 1, 1, 1.005, 0.998, 1, 1, 1, 1],
                                        }
                                }
                                transition={
                                    motionDisabled
                                        ? {duration: 0}
                                        : {
                                            duration: 2.2,
                                            delay: 1,
                                            times: [0, 0.1, 0.18, 0.28, 0.36, 0.42, 0.5, 0.62, 0.8, 1],
                                            repeat: Infinity,
                                            repeatDelay: 5.5,
                                            ease: 'linear',
                                        }
                                }
                            />

                            {/* Horror Light Sweep */}

                            {!motionDisabled && (
                                <motion.div
                                    aria-hidden="true"
                                    className="
                pointer-events-none
                absolute inset-y-0 left-1/2
                w-[290px] -translate-x-1/2
                overflow-hidden
                sm:w-[320px]
            "
                                >
                                    <motion.div
                                        className="
                    absolute inset-y-0
                    w-[35%]
                    bg-gradient-to-r
                    from-transparent
                    via-white/20
                    to-transparent
                    blur-md
                "
                                        animate={{
                                            x: ['-150%', '350%'],
                                            opacity: [0, 0.6, 0],
                                        }}
                                        transition={{
                                            duration: 1.2,
                                            delay: 3,
                                            repeat: Infinity,
                                            repeatDelay: 7,
                                            ease: 'easeInOut',
                                        }}
                                    />
                                </motion.div>
                            )}
                        </motion.div>

                        {/* Rotating Keywords */}

                        <div
                            className="
                                mx-auto mt-6
                                flex w-full flex-col
                                items-center justify-center gap-3
                                sm:mt-7
                            "
                        >
                            <span className="block w-[220px] shrink-0 border-t border-white/20"/>

                            <div className="relative flex items-center justify-center">
                                <WordRotate
                                    words={words}
                                    className="
                                        palatino-text
                                        text-xl font-extrabold tracking-tight
                                        text-[#B8B8B8]
                                        sm:text-2xl md:text-2xl lg:text-2xl
                                    "
                                />
                            </div>

                            <span className="block w-[300px] shrink-0 border-t border-white/20"/>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator - Desktop Only */}

                {isDesktop && (
                    <div
                        className="
                            absolute bottom-5 left-1/2 z-20
                            -translate-x-1/2 sm:bottom-7
                        "
                    >
                        <div className="flex flex-col items-center gap-2 text-white/60">
                            <motion.div
                                animate={reduceMotion ? {} : {y: [0, 6, 0]}}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                                className="
                                    flex h-8 w-[19px]
                                    items-start justify-center
                                    rounded-full border border-white/30 p-1
                                    shadow-[0_0_16px_rgba(220,38,38,0.12)]
                                "
                            >
                                <motion.div
                                    animate={
                                        reduceMotion
                                            ? {}
                                            : {
                                                y: [0, 10, 0],
                                                opacity: [1, 0.35, 1],
                                            }
                                    }
                                    transition={{
                                        duration: 1.5,
                                        repeat: Infinity,
                                        ease: 'easeInOut',
                                    }}
                                    className="size-1.5 rounded-full bg-white/60"
                                />
                            </motion.div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};

export default Hero;
