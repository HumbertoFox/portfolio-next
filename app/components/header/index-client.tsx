'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import LanguageToggleComponent from '@/app/components/languages';
import ThemeToggleComponent from '@/app/components/theme-toggle';
import styles from './styles.module.css';

export default function HeaderComponentClient({ logoPerfil }: { logoPerfil: string }) {
    const t = useTranslations('HeaderComponent');
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const nav = [
        { href: '#about_me', title: t('ButtonTitleOne'), label: t('ButtonOne') },
        { href: '#skills', title: t('ButtonTitleTwo'), label: t('ButtonTwo') },
        { href: '#projects', title: t('ButtonTitleThree'), label: t('ButtonThree') },
    ];

    return (
        <header className={styles.header} data-scrolled={scrolled}>
            <div className={`container ${styles.bar}`}>
                <Link className={styles.logo} href="#start" aria-label="BetoFoxNet_Info">
                    <Image src={logoPerfil} alt="Logo BetoFoxNet" width={96} height={96} />
                </Link>

                <nav className={styles.nav} aria-label="Principal">
                    {nav.map((item, index) => (
                        <Link key={item.href} href={item.href} title={item.title} className={styles.link}>
                            <span className={styles.index}>0{index + 1}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.tools}>
                    <LanguageToggleComponent />
                    <ThemeToggleComponent />
                </div>
            </div>
        </header>
    );
}
