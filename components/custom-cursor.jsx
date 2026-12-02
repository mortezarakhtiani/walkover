'use client';

import { useEffect } from 'react';

export default function CustomCursor() {
    useEffect(() => {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            return;
        }

        const root = document.documentElement;
        const body = document.body;

        const dot = document.querySelector('.cursor-dot');
        const ring = document.querySelector('.cursor-ring');
        const label = ring?.querySelector('span');

        if (!dot || !ring || !label) return;

        const reduceMotion = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        ).matches;

        let mx = -100;
        let my = -100;
        let rx = mx;
        let ry = my;
        let animationId;

        root.classList.add('has-cursor');

        const updatePosition = (x, y) => {
            mx = x;
            my = y;

            body.classList.add('cursor-on');
            dot.style.transform = `translate3d(${mx}px, ${my}px, 0) scale(0.8)`;
        };

        const updateHover = (target) => {
            const element = target?.closest?.(
                '[data-cursor], a, button, input, textarea, select, [role="button"]'
            );

            body.classList.remove('cursor-link', 'cursor-label');

            if (!element) return;

            if (element.dataset.cursor) {
                label.textContent = element.dataset.cursor;
                body.classList.add('cursor-label');
            } else {
                body.classList.add('cursor-link');
            }
        };

        const handleMove = (event) => {
            updatePosition(event.clientX, event.clientY);
        };

        const handleMouseOver = (event) => {
            updateHover(event.target);
        };

        const handleMouseDown = () => {
            body.classList.add('cursor-down');
        };

        const handleMouseUp = () => {
            body.classList.remove('cursor-down');
        };

        const handleMouseLeave = () => {
            body.classList.remove('cursor-on');
        };

        // رویدادهای صفحه اصلی
        const attachEvents = (doc, coordinateOffset = null) => {
            const move = (event) => {
                if (coordinateOffset) {
                    const rect = coordinateOffset.getBoundingClientRect();

                    const scaleX =
                        rect.width / coordinateOffset.clientWidth || 1;
                    const scaleY =
                        rect.height / coordinateOffset.clientHeight || 1;

                    updatePosition(
                        rect.left + event.clientX * scaleX,
                        rect.top + event.clientY * scaleY
                    );
                } else {
                    handleMove(event);
                }
            };

            doc.addEventListener('mousemove', move);
            doc.addEventListener('mouseover', handleMouseOver);
            doc.addEventListener('mousedown', handleMouseDown);
            doc.addEventListener('mouseup', handleMouseUp);
            doc.addEventListener('mouseleave', handleMouseLeave);

            return () => {
                doc.removeEventListener('mousemove', move);
                doc.removeEventListener('mouseover', handleMouseOver);
                doc.removeEventListener('mousedown', handleMouseDown);
                doc.removeEventListener('mouseup', handleMouseUp);
                doc.removeEventListener('mouseleave', handleMouseLeave);
            };
        };

        const detachMain = attachEvents(document);

        // اتصال به iframeهای هم‌دامنه
        const attachedFrames = new WeakMap();

        const attachIframe = (iframe) => {
            if (attachedFrames.has(iframe)) return;

            const onLoad = () => {
                try {
                    const frameDoc = iframe.contentDocument;

                    if (!frameDoc) return;

                    const oldDetach = attachedFrames.get(iframe);
                    oldDetach?.();

                    // مخفی کردن نشانگر پیش‌فرض داخل iframe
                    frameDoc.documentElement.classList.add('has-cursor');

                    let style = frameDoc.getElementById('custom-cursor-style');

                    if (!style) {
                        style = frameDoc.createElement('style');
                        style.id = 'custom-cursor-style';
                        style.textContent = `
                            html.has-cursor,
                            html.has-cursor * {
                                cursor: none !important;
                            }
                        `;
                        frameDoc.head.appendChild(style);
                    }

                    const detach = attachEvents(frameDoc, iframe);
                    attachedFrames.set(iframe, detach);
                } catch (error) {
                    console.warn(
                        'Custom cursor cannot access this iframe:',
                        error
                    );
                }
            };

            iframe.addEventListener('load', onLoad);
            attachedFrames.set(iframe, () => {
                iframe.removeEventListener('load', onLoad);
            });

            // اگر iframe قبلاً بارگذاری شده باشد
            if (iframe.contentDocument?.readyState === 'complete') {
                onLoad();
            }
        };

        const scanIframes = () => {
            document.querySelectorAll('iframe').forEach(attachIframe);
        };

        scanIframes();

        const observer = new MutationObserver(scanIframes);

        observer.observe(document.documentElement, {
            childList: true,
            subtree: true,
        });

        // انیمیشن حلقه
        const animate = () => {
            const k = reduceMotion ? 1 : 0.16;

            rx += (mx - rx) * k;
            ry += (my - ry) * k;

            const scale = body.classList.contains('cursor-down')
                ? ' scale(0.64)'
                : ' scale(0.8)';

            ring.style.transform =
                `translate3d(${rx}px, ${ry}px, 0)${scale}`;

            animationId = requestAnimationFrame(animate);
        };

        animate();

        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            detachMain();
            observer.disconnect();

            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);

            cancelAnimationFrame(animationId);

            root.classList.remove('has-cursor');

            body.classList.remove(
                'cursor-on',
                'cursor-link',
                'cursor-label',
                'cursor-down'
            );
        };
    }, []);

    return (
        <>
            <div className="cursor-dot" />
            <div className="cursor-ring">
                <span />
            </div>
        </>
    );
}
