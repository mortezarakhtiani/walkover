'use client';

import { useEffect, useRef, useState } from 'react';

export default function WalkoverHero() {
  const heroRef = useRef<HTMLElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState('#ece6d8');

  // load saved color
  useEffect(() => {
    try {
      const saved = localStorage.getItem('walkover-color');
      if (saved) setColor(saved);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('walkover-color', color);
    } catch {}
  }, [color]);

  // mouse tracking (exactly like the original)
  useEffect(() => {
    const hero = heroRef.current;
    const wrap = wrapRef.current;
    if (!hero || !wrap) return;

    let R = 56;
    let tx = 0, ty = 0, x = 0, y = 0, r = 0, tr = 0;
    let running = false;

    const loop = () => {
      x += (tx - x) * 0.25;
      y += (ty - y) * 0.25;
      r += (tr - r) * 0.2;

      wrap.style.setProperty('--mx', x.toFixed(1) + 'px');
      wrap.style.setProperty('--my', y.toFixed(1) + 'px');
      wrap.style.setProperty('--r', r.toFixed(1) + 'px');

      if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 || Math.abs(tr - r) > 0.1) {
        requestAnimationFrame(loop);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running) {
        running = true;
        requestAnimationFrame(loop);
      }
    };

    const move = (e: PointerEvent) => {
      const b = wrap.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      if (tr === 0) {
        x = tx;
        y = ty;
      }
      tr = R;
      kick();
    };

    const leave = () => {
      tr = 0;
      kick();
    };

    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerdown', move);
    hero.addEventListener('pointerleave', leave);

    return () => {
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerdown', move);
      hero.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@700&family=Lora:ital@1&display=swap');

        .walkover-hero {
          --bg: #0b0a09;
          --title-color: ${color};
          position: relative;
          display: grid;
          place-items: center;
          min-height: 100svh;
          background: var(--bg);
          overflow: hidden;
          color: #e8e1d2;
          font-family: Inter, system-ui, sans-serif;
        }

        .walkover-wrap {
          --mx: 50%;
          --my: 50%;
          --r: 0px;
          --w: min(92vw, 920px);
          position: relative;
          z-index: 1;
          width: var(--w);
        }

        .walkover-stack {
          position: relative;
          filter: drop-shadow(0 0 8px ${color}66)
                  drop-shadow(0 0 24px ${color}33);
        }

        .walkover-welcome {
          width: max-content;
          margin: 0 0 1.2% 1.7%;
          font: 700 calc(var(--w) * 0.022) / 1 Inter, sans-serif;
          letter-spacing: -0.01em;
          color: #e8e1d2;
          user-select: none;
        }

        .walkover-rule {
          display: flex;
          align-items: center;
          gap: 0.3em;
          height: 0.6em;
          margin-top: 0.3em;
          opacity: 0.75;
        }

        .walkover-rule i {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, currentColor);
        }

        .walkover-rule i:last-child {
          background: linear-gradient(270deg, transparent, currentColor);
        }

        .walkover-rule svg {
          height: 0.6em;
          width: 1.2em;
          flex: none;
        }

        .walkover-title {
          width: 100%;
          font-size: calc(var(--w) * 0.145);
          font-weight: 700;
          letter-spacing: -0.03em;
          line-height: 0.9;
          color: var(--title-color);
          text-shadow:
            0 0 12px ${color}88,
            0 0 30px ${color}44,
            0 0 60px ${color}22;
          user-select: none;
        }

        .walkover-tag {
          margin: calc(var(--w) * 0.012) 0 0;
          text-align: right;
          font: italic 400 calc(var(--w) * 0.022) / 1.2 Lora, Georgia, serif;
          color: #e8e1d2;
          opacity: 0.92;
        }

        .walkover-grain {
          position: absolute;
          inset: -50%;
          z-index: 3;
          pointer-events: none;
          width: 200%;
          height: 200%;
          opacity: 0.28;
          mix-blend-mode: overlay;
          background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.1 -.1'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
          animation: walkover-grain 0.6s steps(1) infinite;
        }

        @keyframes walkover-grain {
          0% { transform: translate(0, 0); }
          15% { transform: translate(-7%, 4%); }
          30% { transform: translate(5%, -8%); }
          45% { transform: translate(-4%, 9%); }
          60% { transform: translate(8%, 3%); }
          75% { transform: translate(-9%, -5%); }
          90% { transform: translate(3%, 7%); }
        }

        .walkover-vignette {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
          background: radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.75) 100%);
          animation: walkover-flicker 5s infinite;
        }

        @keyframes walkover-flicker {
          0%, 100% { opacity: 1; }
          8% { opacity: 0.92; }
          9% { opacity: 1; }
          52% { opacity: 0.95; }
          54% { opacity: 1; }
          81% { opacity: 0.9; }
          83% { opacity: 1; }
        }

        .walkover-picker {
          position: fixed;
          z-index: 10;
          left: max(14px, env(safe-area-inset-left, 0px));
          bottom: calc(14px + env(safe-area-inset-bottom, 0px));
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 12px;
          border-radius: 999px;
          background: rgba(20, 18, 15, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.14);
          font: 600 12px/1 system-ui, sans-serif;
          color: #cfc8b8;
        }

        .walkover-picker .sw {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.3);
          cursor: pointer;
        }

        .walkover-picker input[type="color"] {
          width: 26px;
          height: 22px;
          padding: 0;
          border: 0;
          background: none;
          cursor: pointer;
        }

        @media (prefers-reduced-motion: reduce) {
          .walkover-grain,
          .walkover-vignette {
            animation: none;
          }
        }
      `}</style>

      <section className="walkover-hero" ref={heroRef}>
        <div className="walkover-wrap" ref={wrapRef}>
          <div className="walkover-stack">
            <div className="walkover-welcome">
              <span>Welcome to</span>
              <div className="walkover-rule">
                <i />
                <svg viewBox="0 0 24 12" aria-hidden="true">
                  <path d="M12 1 13.3 5 17.5 6 13.3 7 12 11 10.7 7 6.5 6 10.7 5Z" fill="currentColor" />
                  <circle cx="3" cy="6" r="1" fill="currentColor" />
                  <circle cx="21" cy="6" r="1" fill="currentColor" />
                </svg>
                <i />
              </div>
            </div>

            <div className="walkover-title">WALKOVER</div>

            <p className="walkover-tag">Story , Horror , Crime</p>
          </div>
        </div>

        <div className="walkover-grain" />
        <div className="walkover-vignette" />
      </section>

      <div className="walkover-picker">
        <span>Walkover color</span>
        <button
          className="sw"
          style={{ background: '#ece6d8' }}
          onClick={() => setColor('#ece6d8')}
          aria-label="Bone"
        />
        <button
          className="sw"
          style={{ background: '#e2b563' }}
          onClick={() => setColor('#e2b563')}
          aria-label="Gold"
        />
        <button
          className="sw"
          style={{ background: '#b3262e' }}
          onClick={() => setColor('#b3262e')}
          aria-label="Blood red"
        />
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          aria-label="Custom color"
        />
      </div>
    </>
  );
}