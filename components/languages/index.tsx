'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { FaLanguage } from 'react-icons/fa6';
import { useLocale } from 'next-intl';
import styles from './styles.module.css';

type Lang = 'pt' | 'en';

const hasCookie = () => document.cookie.split('; ').some((row) => row.startsWith('portfolioLocale='));

const saveCookie = (value: Lang) => {
    document.cookie = `portfolioLocale=${value}; path=/; max-age=31536000; samesite=lax`;
};

export default function LanguageToggleComponent() {
    const locale = useLocale();
    const router = useRouter();

    const changeLocale = (next: Lang) => {
        saveCookie(next);
        router.refresh();
    };

    // Primeira visita: usa o idioma do navegador
    useEffect(() => {
        if (hasCookie()) return;
        const browser: Lang = navigator.language.startsWith('en') ? 'en' : 'pt';
        saveCookie(browser);
        if (browser !== 'pt') router.refresh();
    }, [router]);

    return (
        <div className={styles.group} role="group" aria-label="Idioma / Language">
            <FaLanguage className={styles.icon} aria-hidden />
            {(['pt', 'en'] as const).map((lang) => (
                <button
                    key={lang}
                    type="button"
                    className={styles.option}
                    aria-pressed={locale === lang}
                    onClick={() => changeLocale(lang)}
                    disabled={locale === lang}
                >
                    {lang}
                </button>
            ))}
        </div>
    );
}
