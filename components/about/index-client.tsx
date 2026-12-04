'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import { useReveal } from '@/hooks/use-reveal';
import styles from './styles.module.css';

export default function AboutComponentClient({ fotoPerfil }: { fotoPerfil: string }) {
    const t = useTranslations('AboutComponent');
    const aboutRef = useRef<HTMLElement>(null);
    const titleAboutRef = useRef<HTMLDivElement>(null);
    const imageAboutRef = useRef<HTMLDivElement>(null);
    const textAboutRef = useRef<HTMLDivElement>(null);
    const buttonAboutRef = useRef<HTMLDivElement>(null);

    useReveal(aboutRef, [
        { ref: titleAboutRef, from: { y: 60 } },
        { ref: imageAboutRef, from: { x: -80, scale: 0.92 }, delay: 0.1 },
        { ref: textAboutRef, from: { x: 80 }, delay: 0.1 },
        { ref: buttonAboutRef, from: { y: 40 }, delay: 0.4 },
    ]);

    return (
        <section className={`section ${styles.about}`} id="about_me" ref={aboutRef}>
            <div className="container">
                <div className={`${styles.head} reveal`} ref={titleAboutRef}>
                    <span className="eyebrow">01 / {t('Hthird')}</span>
                    <h3 className="sectionTitle">{t('Hthird')}</h3>
                </div>

                <div className={styles.grid}>
                    <div className={`${styles.photo} reveal`} ref={imageAboutRef}>
                        <div className="frame">
                            <Image src={fotoPerfil} alt={t('ImgAlt')} width={1024} height={1024} priority />
                        </div>
                    </div>

                    <div className={`${styles.panel} reveal`} ref={textAboutRef}>
                        <div className={styles.text}>
                            <p><strong>{t('ParagrafOne')}</strong></p>
                            <p><strong>{t('ParagrafSecond')} 📚</strong></p>
                            <p>{t('ParagrafThree')}</p>
                            <p>{t('ParagrafFour')} 👨‍🎓.</p>
                            <p>{t('ParagrafFive')}</p>
                            <p>{t('ParagrafSix')} 😁</p>
                            <p>{t('ParagrafSeven')} 💜</p>
                        </div>

                        <div className={`${styles.cta} reveal`} ref={buttonAboutRef}>
                            <Link className="btn" href="/file/cv.pdf" target="_blank" rel="noopener">
                                {t('LinkCv')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
