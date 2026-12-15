'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useLocale, useTranslations } from 'next-intl';
import SocialComponent from '@/app/components/social';
import styles from './styles.module.css';

export default function StartComponentClient({ fotoPerfil }: { fotoPerfil: string }) {
    const locale = useLocale();
    const t = useTranslations('StartComponent');
    const nameRef = useRef<HTMLHeadingElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const socialRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLDivElement>(null);

    // Entrada do bloco de texto, redes e foto (uma vez)
    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const targets = [textRef.current, socialRef.current, imgRef.current];

        if (reduce) {
            gsap.set(targets, { opacity: 1 });
            return;
        }

        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' });
            gsap.fromTo(socialRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.35, ease: 'power3.out' });
            gsap.fromTo(imgRef.current, { opacity: 0, scale: 0.88, rotate: -3 }, { opacity: 1, scale: 1, rotate: 0, duration: 1.1, ease: 'power3.out' });
        });

        return () => ctx.revert();
    }, []);

    // Letras do nome entrando em sequência (refaz ao trocar de idioma)
    useEffect(() => {
        const letters = nameRef.current?.querySelectorAll('span');
        if (!letters?.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const tween = gsap.fromTo(
            letters,
            { opacity: 0, y: 40, filter: 'blur(8px)' },
            { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6, stagger: 0.035, ease: 'power4.out', delay: 0.2 },
        );

        return () => { tween.kill(); };
    }, [locale]);

    const name = t('Hfirst');

    return (
        <section className={styles.hero} id="start">
            <div className={`container ${styles.grid}`}>
                <div className={styles.content}>
                    <div className={`${styles.text} reveal`} ref={textRef}>
                        <span className="eyebrow">BetoFoxNet_Info</span>
                        <p className={styles.hello}>{t('Paragraf')} 🖖,</p>
                        <h1 className={styles.name} ref={nameRef} key={locale} aria-label={name}>
                            {name.split('').map((char, i) => (
                                <span key={`${char}-${i}`} aria-hidden>{char === ' ' ? '\u00A0' : char}</span>
                            ))}
                        </h1>
                        <h2 className={styles.role}>
                            {t('Hsecond')}
                            <i className={styles.caret} aria-hidden />
                        </h2>
                    </div>

                    <SocialComponent socialRef={socialRef} />
                </div>

                <div className={`${styles.visual} reveal`} ref={imgRef}>
                    <div className="frame">
                        <Image src={fotoPerfil} alt={t('ImgAlt')} width={1024} height={1024} />
                    </div>
                    <span className={`${styles.chip} ${styles.chipA}`}>Next.js</span>
                    <span className={`${styles.chip} ${styles.chipB}`}>Laravel</span>
                    <span className={`${styles.chip} ${styles.chipC}`}>TypeScript</span>
                    <span className={`${styles.chip} ${styles.chipD}`}>Php</span>
                </div>
            </div>
        </section>
    );
}
