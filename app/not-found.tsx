'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import styles from './not-found.module.css';

export default function NotFound() {
    const t = useTranslations('NotFound');
    const router = useRouter();

    useEffect(() => {
        const timeout = setTimeout(() => router.back(), 3000);
        return () => clearTimeout(timeout);
    }, [router]);

    return (
        <main className={styles.wrap}>
            <p className={styles.code} data-text="404">404</p>
            <h1 className={styles.title}>{t('TextTitle')}</h1>
            <p className={styles.text}>{t('TextParagraf')}</p>
        </main>
    );
}
