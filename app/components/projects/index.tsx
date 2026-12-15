'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { projects } from '@/app/data/projects';
import { useReveal } from '@/app/hooks/use-reveal';
import ProjectCard from '@/app/components/projects/project-card';
import styles from './styles.module.css';

export default function ProjectComponent() {
    const t = useTranslations('ProjectComponent');
    const sectionRef = useRef<HTMLElement>(null);
    const headRef = useRef<HTMLDivElement>(null);
    const filterRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const [activeTag, setActiveTag] = useState<string | null>(null);
    const [ready, setReady] = useState(false);

    useReveal(sectionRef, [
        { ref: headRef, from: { y: 60 } },
        { ref: filterRef, from: { y: 30 }, delay: 0.2 },
    ]);

    // Dispara a animação dos cards quando a grade entra na tela
    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setReady(true);
                observer.disconnect();
            }
        }, { rootMargin: '0px 0px -10% 0px' });

        observer.observe(grid);
        return () => observer.disconnect();
    }, []);

    // Tags geradas automaticamente a partir da `stack` de cada projeto
    const tags = useMemo(() => {
        const count = new Map<string, number>();
        projects.forEach((p) => p.stack.forEach((tech) => count.set(tech, (count.get(tech) ?? 0) + 1)));
        return [...count.entries()]
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .map(([tech, total]) => ({ tech, total }));
    }, []);

    const visible = useMemo(() => {
        const numbered = projects.map((project, index) => ({ project, number: index + 1 }));
        const filtered = activeTag ? numbered.filter(({ project }) => project.stack.includes(activeTag)) : numbered;
        return [...filtered].sort((a, b) => Number(!!b.project.featured) - Number(!!a.project.featured));
    }, [activeTag]);

    return (
        <section className={`section ${styles.projects}`} id="projects" ref={sectionRef}>
            <div className="container">
                <div className={`${styles.head} reveal`} ref={headRef}>
                    <div>
                        <span className="eyebrow">03 / {t('Eyebrow')}</span>
                        <h5 className="sectionTitle">{t('Hfifth')}</h5>
                        <p className={styles.subtitle}>{t('Subtitle')}</p>
                    </div>

                    <div className={styles.counter} aria-live="polite">
                        <strong>{String(visible.length).padStart(2, '0')}</strong>
                        <span>/ {String(projects.length).padStart(2, '0')} {t('Counter')}</span>
                    </div>
                </div>

                <div
                    className={`${styles.filters} reveal`}
                    ref={filterRef}
                    role="group"
                    aria-label={t('FilterLabel')}
                >
                    <button
                        type="button"
                        className={styles.chip}
                        aria-pressed={activeTag === null}
                        onClick={() => setActiveTag(null)}
                    >
                        {t('FilterAll')} <em>{projects.length}</em>
                    </button>
                    {tags.map(({ tech, total }) => (
                        <button
                            key={tech}
                            type="button"
                            className={styles.chip}
                            aria-pressed={activeTag === tech}
                            onClick={() => setActiveTag(activeTag === tech ? null : tech)}
                        >
                            {tech} <em>{total}</em>
                        </button>
                    ))}
                </div>

                <div className={styles.grid} ref={gridRef} data-ready={ready} key={activeTag ?? 'all'}>
                    {visible.length === 0 && <p className={styles.empty}>{t('Empty')}</p>}
                    {visible.map(({ project, number }, order) => (
                        <ProjectCard key={project.id} project={project} number={number} order={order} activeTag={activeTag} />
                    ))}
                </div>
            </div>
        </section>
    );
}
