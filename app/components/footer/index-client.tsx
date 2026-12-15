'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useTranslations } from 'next-intl';
import SocialComponent from '@/app/components/social';
import { useReveal } from '@/app/hooks/use-reveal';
import styles from './styles.module.css';

const years = new Date().getFullYear() - 2002;

export default function FooterComponentClient({ logoPerfil }: { logoPerfil: string }) {
    const t = useTranslations('FooterComponent');
    const footerRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const centerRef = useRef<HTMLDivElement>(null);
    const logoRef = useRef<HTMLDivElement>(null);

    useReveal(footerRef, [
        { ref: leftRef, from: { x: -60 } },
        { ref: centerRef, from: { y: 40 }, delay: 0.15 },
        { ref: logoRef, from: { x: 60, scale: 0.9 }, delay: 0.3 },
    ], 'top 95%');

    return (
        <footer className={styles.footer} ref={footerRef}>
            <div className={`container ${styles.grid}`}>
                <div className={`${styles.left} reveal`} ref={leftRef}>
                    <p>{t('ParagrafOneFirst')} <strong>{years}</strong> {t('ParagrafOneSecond')}</p>
                    <p>{t('ParagrafSecond')}</p>
                </div>

                <div className={`${styles.center} reveal`} ref={centerRef}>
                    <h6 className={styles.cta}>{t('Hsexth')}</h6>
                    <SocialComponent />
                </div>

                <div className={`${styles.logo} reveal`} ref={logoRef}>
                    <Image src={logoPerfil} alt="Logo BetoFoxNet" width={192} height={192} />
                </div>
            </div>

            <p className={styles.copy}>© {new Date().getFullYear()} Humberto Ribeiro · BetoFoxNet_Info</p>
        </footer>
    );
}
