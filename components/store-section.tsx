
"use client";

import Link from "next/link";
import { CustomTitle } from "@/components/custom/title";

const STORE_BACKGROUND_IMAGE = "/videos/store-section.mp4";

interface StoreSectionProps {
  image?: string;
  imageAlt?: string;
  title: string;
  description: string;
  reverse?: boolean;
  className?: string;
}

export default function StoreSection({
  image = STORE_BACKGROUND_IMAGE,
  imageAlt = "فضای فروشگاه",
  title,
  description,
  className = "",
}: StoreSectionProps) {
  return (
    <section className={`store-section bg-black ${className}`}>
      <div className="store-banner">

        {/* Background Video */}
        <div className="store-background">
          <video
            className="store-background-image"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={imageAlt}
          >
            <source src={image} type="video/mp4" />
          </video>
        </div>

        {/* Vignette */}
        <div className="store-vignette" />

        {/* Content */}
        <div className="store-content">
          <CustomTitle className="store-glitch-title">
            {title}
          </CustomTitle>

          <p className="store-description">
            {description}
          </p>

          <Link
            href="/landing-v2"
            className="store-hint"
          >
            برای ورود به فروشگاه اینجا را کلیک کن
          </Link>
        </div>
      </div>

      <style jsx>{`
        .store-section {
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
          padding: clamp(20px, 4vw, 64px);
        }

        .store-banner {
          position: relative;
          display: block;
          width: 100%;
          max-width: 1100px;
          aspect-ratio: 1920 / 1080;
          overflow: hidden;
          isolation: isolate;
          container-type: inline-size;

          background: transparent;
          border: 1px solid rgba(200, 206, 212, .12);
          border-radius: clamp(16px, 2.6vw, 32px);
          box-shadow: 0 24px 60px rgba(0, 0, 0, .55);
        }

        /* Background Video */
        .store-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
        }

        .store-background-image {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
        }

        /* Vignette */
        .store-vignette {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;

          background: radial-gradient(
            ellipse at 40% 50%,
            transparent 30%,
            rgba(2, 3, 4, .9) 100%
          );
        }

        /* Content */
        .store-content {
          position: absolute;
          z-index: 3;
          top: 50%;
          inset-inline-start: 8cqw;
          width: 46cqw;
          transform: translateY(-50%);
          text-align: right;
        }

        /* Title */
        .store-banner :global(.store-glitch-title) {
          position: relative;
          isolation: isolate;

          font-size: clamp(54px, 8cqw, 100px) !important;
          line-height: 1.5 !important;

          text-shadow: 0 0 3cqw rgba(200, 206, 212, .25);
        }

        /* Glitch Layers */
        .store-banner :global(.store-glitch-title)::before,
        .store-banner :global(.store-glitch-title)::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;

          opacity: 0;
          pointer-events: none;

          font: inherit;
          line-height: inherit;
          letter-spacing: inherit;
          text-align: inherit;
          white-space: inherit;
        }

        .store-banner :global(.store-glitch-title)::before {
          color: #dce3eb;
          animation: store-g1 3.2s steps(1) infinite;
        }

        .store-banner :global(.store-glitch-title)::after {
          color: #8799b5;
          animation: store-g2 3.2s steps(1) infinite 0.4s;
        }

        @keyframes store-g1 {
          0%, 72%, 100% {
            opacity: 0;
            clip-path: inset(0 0 100% 0);
            transform: translateX(0);
          }

          73% {
            opacity: .8;
            clip-path: inset(10% 0 80% 0);
            transform: translateX(-8px);
          }

          74% {
            opacity: .9;
            clip-path: inset(42% 0 45% 0);
            transform: translateX(8px);
          }

          75% {
            opacity: .75;
            clip-path: inset(70% 0 15% 0);
            transform: translateX(-5px);
          }

          76% {
            opacity: .9;
            clip-path: inset(25% 0 55% 0);
            transform: translateX(10px);
          }

          77% {
            opacity: .6;
            clip-path: inset(55% 0 25% 0);
            transform: translateX(-10px);
          }

          78% {
            opacity: 0;
          }
        }

        @keyframes store-g2 {
          0%, 68%, 100% {
            opacity: 0;
            clip-path: inset(0 0 100% 0);
            transform: translateX(0);
          }

          69% {
            opacity: .8;
            clip-path: inset(35% 0 50% 0);
            transform: translateX(10px);
          }

          70% {
            opacity: .95;
            clip-path: inset(12% 0 75% 0);
            transform: translateX(-12px);
          }

          71% {
            opacity: .8;
            clip-path: inset(62% 0 18% 0);
            transform: translateX(7px);
          }

          72% {
            opacity: .95;
            clip-path: inset(48% 0 35% 0);
            transform: translateX(-8px);
          }

          73% {
            opacity: 0;
          }
        }

        /* Description */
        .store-description {
          margin-top: 2cqw;
          max-width: 38cqw;

          color: #cbcbcb;
          font-family: 'Pouran', sans-serif;
          font-size: 2.2cqw;
          font-weight: 300;
          line-height: 1.9;
        }

        /* Button */
        .store-banner :global(a.store-hint) {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;

          font-family: 'Pouran', sans-serif !important;

          margin-top: 2.8cqw !important;
          padding: 1.5cqw 3cqw !important;
          min-height: 48px !important;

          white-space: nowrap !important;

          background-color: rgb(28, 50, 112) !important;
          background-image: none !important;

          border: 1px solid rgba(120, 145, 215, .45) !important;
          border-radius: 8px !important;

          color: #ccd0d7 !important;
          font-weight: 500 !important;
          font-size: clamp(18px, 1.9cqw, 20px) !important;
          line-height: 1.6 !important;
          text-decoration: none !important;

          opacity: 1 !important;
          visibility: visible !important;

          transition:
            background-color .25s ease,
            box-shadow .25s ease,
            border-color .25s ease,
            transform .25s ease !important;
        }

        .store-banner :global(a.store-hint:hover) {
          background-color: #1c3270 !important;
          border-color: rgba(150, 172, 235, .8) !important;
          box-shadow: 0 0 2.4cqw rgba(60, 95, 200, .45) !important;
          transform: translateY(-2px);
        }

        /* Ambient Flicker */
        .store-glow {
          animation: store-flick 8s steps(1) infinite;
        }

        @keyframes store-flick {
          0%, 84%, 88%, 92%, 100% {
            opacity: 1;
          }

          86%, 90% {
            opacity: .2;
          }

          95% {
            opacity: .65;
          }
        }

        /* Tablet */
        @media (max-width: 900px) {
          .store-content {
            width: 52cqw;
            inset-inline-start: 6cqw;
          }

          .store-banner :global(.store-glitch-title) {
            font-size: 8.4cqw !important;
          }

          .store-description {
            max-width: 44cqw;
            font-size: max(16px, 2.2cqw);
          }

          .store-banner :global(a.store-hint) {
            margin-top: 2.5cqw !important;
            padding: 1.8cqw 3.2cqw !important;
            font-size: max(16px, 2.2cqw) !important;
          }
        }

        /* Mobile */
        @media (max-width: 620px) {
          .store-banner {
            width: 100%;
            aspect-ratio: 5 / 8;
          }

          .store-vignette {
            background: radial-gradient(
              ellipse at 50% 35%,
              transparent 30%,
              rgba(2, 3, 4, .9) 100%
            );
          }

          .store-content {
            top: auto;
            bottom: 0;

            inset-inline-start: 0;
            inset-inline-end: 0;

            width: auto;
            transform: none;

            padding: 0 6cqw 7cqw;
            text-align: center;
          }

          .store-banner :global(.store-glitch-title) {
            font-size: clamp(36px, 11cqw, 64px) !important;
            line-height: 1.5 !important;
          }

          .store-description {
            margin: 2cqw auto 0;
            max-width: none;

            font-size: clamp(16px, 4.5cqw, 22px);
            line-height: 2;
          }

          .store-banner :global(a.store-hint) {
            margin-top: 4cqw !important;
            padding: 3.8cqw 6.5cqw !important;
            min-height: 48px !important;

            font-size: clamp(16px, 4.6cqw, 22px) !important;
            border-radius: 1.4cqw !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .store-glow {
            animation: none;
          }

          .store-banner :global(.store-glitch-title)::before,
          .store-banner :global(.store-glitch-title)::after {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
