'use client';

import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Target = RefObject<Element | null>;

interface RevealStep {
    ref: Target;
    from: gsap.TweenVars;
    delay?: number;
}

/**
 * Revela elementos (que começam com a classe global `.reveal`, opacity: 0)
 * quando a seção entra na tela. Respeita `prefers-reduced-motion`.
 */
export function useReveal(trigger: Target, steps: RevealStep[], start = 'top 75%') {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const ctx = gsap.context(() => {
            steps.forEach(({ ref, from, delay = 0 }) => {
                const el = ref.current;
                if (!el) return;

                if (reduce) {
                    gsap.set(el, { opacity: 1 });
                    return;
                }

                gsap.fromTo(el, { opacity: 0, ...from }, {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    duration: 0.9,
                    delay,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: trigger.current, start },
                });
            });
        });

        return () => ctx.revert();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
