'use client';

import Image from 'next/image';
import type { CSSProperties, PointerEvent } from 'react';
import { FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6';
import { useLocale, useTranslations } from 'next-intl';
import type { Project } from '@/app/types';
import styles from './styles.module.css';

interface ProjectCardProps {
    project: Project;
    /** Posição original do projeto (1, 2, 3…) — vira o "número do módulo". */
    number: number;
    /** Posição na lista exibida — controla o atraso da animação de entrada. */
    order: number;
    activeTag: string | null;
}

export default function ProjectCard({ project, number, order, activeTag }: ProjectCardProps) {
    const t = useTranslations('ProjectComponent');
    const locale = useLocale() === 'en' ? 'en' : 'pt';
    const { title, description, stack, github, live, image, featured, wip } = project;
    const label = String(number).padStart(2, '0');

    const handleMove = (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType !== 'mouse') return;
        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        el.style.setProperty('--rx', `${(y / rect.height - 0.5) * -7}deg`);
        el.style.setProperty('--ry', `${(x / rect.width - 0.5) * 7}deg`);
    };

    const handleLeave = (e: PointerEvent<HTMLElement>) => {
        e.currentTarget.style.setProperty('--rx', '0deg');
        e.currentTarget.style.setProperty('--ry', '0deg');
    };

    const style = {
        '--order': order,
        '--hue': (number * 53) % 360,
    } as CSSProperties;

    return (
        <article
            className={styles.card}
            style={style}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
        >
            <div className={styles.inner}>
                <div className={styles.media}>
                    {image ? (
                        <Image
                            src={image}
                            alt=""
                            fill
                            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 380px"
                            className={styles.cover}
                        />
                    ) : (
                        <div className={styles.placeholder} aria-hidden>
                            <span className={styles.bigNumber}>{label}</span>
                            <span className={styles.glyph}>{`// ${stack[0] ?? 'module'}`}</span>
                        </div>
                    )}

                    <div className={styles.scan} aria-hidden />

                    <div className={styles.badges}>
                        <span className={styles.index}>MOD_{label}</span>
                        {featured && <span className={styles.featured}>★ {t('Featured')}</span>}
                    </div>
                </div>

                <div className={styles.body}>
                    <div className={styles.status}>
                        {wip ? (
                            <><i className={`${styles.led} ${styles.ledWip}`} aria-hidden />{t('Wip')}</>
                        ) : live ? (
                            <><i className={styles.led} aria-hidden />{t('Online')}</>
                        ) : null}
                    </div>

                    <h4 className={styles.title}>{title}</h4>
                    <p className={styles.description}>{description[locale]}</p>

                    <ul className={styles.tags} aria-label="Stack">
                        {stack.map((tech) => (
                            <li key={tech} className={tech === activeTag ? styles.tagActive : styles.tag}>{tech}</li>
                        ))}
                    </ul>

                    {(github || live) && (
                        <div className={styles.actions}>
                            {github && (
                                <a className={styles.action} href={github} target="_blank" rel="noopener noreferrer">
                                    <FaGithub aria-hidden /> {t('Code')}
                                </a>
                            )}
                            {live && (
                                <a className={`${styles.action} ${styles.actionPrimary}`} href={live} target="_blank" rel="noopener noreferrer">
                                    {t('Live')} <FaArrowUpRightFromSquare aria-hidden />
                                </a>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </article>
    );
}
