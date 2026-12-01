'use client';

import { useEffect, useState } from 'react';

const navItems = [
  { label: 'خانه', href: '/' },
  { label: 'فروشگاه', href: '/landing_v2' },
  { label: 'کانال یوتیوب', href: '/youtube_channel' },
  { label: 'داستان های من', href: '/my_stories' },
];

export default function WalkoverHero() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="w-full h-screen box-border pt-6 px-6">

      <div
        className="relative w-full h-full rounded-2xl"
        style={{
          backgroundImage: "url('/images/Vintage.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <header
          className={`
            sticky top-6 left-0 right-0 z-50
            flex items-center justify-between
            rounded-2xl px-6 py-10 md:px-10
            transition-all duration-1000 ease-in-out
            ${
              isScrolled
                ? 'bg-black/30 backdrop-blur-xl shadow-lg'
                : 'bg-transparent shadow-none'
            }
          `}
          dir="rtl"
        >
          <nav className="hidden sm:block">
            <ul className="flex items-center gap-4 text-[18px] text-white tracking-wide">
              {navItems.map((item, index) => (
  <li
    key={item.href}
    className="flex items-center"
    onMouseEnter={(e) => {
      e.currentTarget.querySelector('a')?.style.setProperty('color', '#C5A978', 'important');
      e.currentTarget.querySelector('span')?.style.setProperty('color', '#C5A978', 'important');
    }}
    onMouseLeave={(e) => {
      e.currentTarget.querySelector('a')?.style.setProperty('color', '#ffffff', 'important');
      e.currentTarget.querySelector('span')?.style.setProperty('color', 'rgba(255,255,255,0.7)', 'important');
    }}
  >
    <a
      href={item.href}
      style={{ color: '#ffffff', transition: 'color 300ms ease' }}
    >
      {item.label}
    </a>

    {index < navItems.length - 1 && (
      <span
        className="mr-1 text-white/70"
        style={{ transition: 'color 300ms ease',
       cursor: 'default',}}
      >
        ،
      </span>
    )}
  </li>
))}

                <span
                    className="text-white/50"
                    style={{marginInlineStart: '-10px'}}
                >
                .
              </span>
            </ul>
          </nav>
        </header>

        <iframe
          src="/walkover-hero-light.html"
          title="Walkover Hero"
          className="relative z-10 block w-full h-full border-0"
          style={{
            backgroundColor: 'transparent',
            borderRadius: 'inherit',
          }}
        />
      </div>
    </main>
  );
}