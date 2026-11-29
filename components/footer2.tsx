
'use client';

import { motion } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import Logo from '@/components/logo';

const Footer = () => {
    const socialLinks = [
        {
            href: '#',
            label: 'YouTube',
            icon: '/icons/youtube.svg',
        },
        {
            href: '#',
            label: 'Instagram',
            icon: '/icons/instagram.svg',
        },
        {
            href: '#',
            label: 'Telegram',
            icon: '/icons/telegram.svg',
        },
        {
            href: '#',
            label: 'X',
            icon: '/icons/x-formerly-twitter.svg',
        },
    ];

    return (
        <footer className="relative overflow-hidden bg-background" dir="rtl">
            <div className="container mx-auto border-b border-border/50 px-6 pb-8 pt-14">

                {/* Brand */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex w-full flex-col items-center text-center"
                >
                    <div className="mb-5">
                        <Logo />
                    </div>

                    <p className="mb-8 max-w-md text-sm leading-8 text-muted-foreground font-pouran">
                        Walkover، مرجع روایت داستان‌های مرموز،
                        رویدادهای غیرمعمول و پرونده‌های ناشناخته.
                    </p>

                    {/* Social Media */}
                    <div className="flex flex-col items-center gap-4">
                        <p className="text-sm font-medium text-foreground font-pouran">
                            شبکه‌های اجتماعی
                        </p>

                        <div className="flex items-center gap-3">
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={index}
                                    href={social.href}
                                    whileHover={{ scale: 1.08, y: -2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="flex size-10 items-center justify-center rounded-md border border-border/60 bg-background transition-colors hover:border-border hover:bg-muted"
                                    aria-label={social.label}
                                    title={social.label}
                                >
                                    <img
                                        src={social.icon}
                                        alt={social.label}
                                        className="size-5 object-contain"
                                    />
                                </motion.a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            <Separator className="bg-border/50" />

            {/* Copyright */}
            <div className="container mx-auto flex flex-col items-center justify-center gap-3 px-6 py-6 text-center">
                <p className="text-xs text-muted-foreground font-pouran">
                    © ۲۰۲۶ Walkover. تمامی حقوق محفوظ است.
                </p>

                <p className="text-xs text-muted-foreground font-pouran">
                    ارائه‌شده با هدف روایت، بررسی و بازشناسی داستان‌ها و رویدادهای غیرمعمول.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
