'use client';

import { useSyncExternalStore } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa6';
import { useTranslations } from 'next-intl';
import { useTheme } from '@/app/components/theme-provider';
import styles from './styles.module.css';

const noopSubscribe = () => () => { };

export default function ThemeToggleComponent() {
    const t = useTranslations('HeaderComponent');
    const { theme, toggleTheme } = useTheme();
    // false no servidor / true no cliente — evita divergência de hidratação
    const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);

    const isDark = theme === 'dark';
    const label = isDark ? t('SwitchTitleDark') : t('SwitchTitleLight');

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={toggleTheme}
            role="switch"
            aria-checked={mounted ? isDark : true}
            aria-label={t('ThemeToggle')}
            title={mounted ? label : undefined}
        >
            <span className={styles.thumb} data-dark={mounted ? isDark : true}>
                {mounted && !isDark ? <FaSun /> : <FaMoon />}
            </span>
        </button>
    );
}
