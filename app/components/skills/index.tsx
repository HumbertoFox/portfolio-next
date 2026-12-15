'use client';

import {
    AmazonwebservicesOriginalWordmark, Css3Original, DockerOriginal, ElectronOriginal, ExpressOriginal,
    GithubOriginal, GitOriginal, Html5Original, JavascriptOriginal, LaravelOriginal, MariadbOriginal,
    NextjsOriginal, PhpOriginal, PostgresqlOriginal, PrismaOriginal, ReactOriginal,
    StyledcomponentsOriginal, TailwindcssOriginal, TypescriptOriginal, VitejsOriginal,
} from 'devicons-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useReveal } from '@/app/hooks/use-reveal';
import type { Skill } from '@/app/types';
import styles from './styles.module.css';

const clean = (text: string) => text.replace(/\*\*/g, '');

export default function SkillsComponent() {
    const t = useTranslations('SkillsComponent');
    const [visibleSkills, setVisibleSkills] = useState<number>(6);
    const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
    const skillsRef = useRef<HTMLElement>(null);
    const titleSkillsRef = useRef<HTMLDivElement>(null);
    const gridSkillsRef = useRef<HTMLDivElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);

    const skillsData: Skill[] = [
        { icon: <Html5Original size="56" />, name: 'HTML5', description: t('DescriptionFirst') },
        { icon: <Css3Original size="56" />, name: 'CSS3', description: t('DescriptionSecond') },
        { icon: <JavascriptOriginal size="56" />, name: 'JavaScript', description: t('DescriptionThird') },
        { icon: <TypescriptOriginal size="56" />, name: 'TypeScript', description: t('DescriptionFourth') },
        { icon: <PhpOriginal size="56" />, name: 'PHP', description: t('DescriptionFifth') },
        { icon: <TailwindcssOriginal size="56" />, name: 'TailwindCss', description: t('DescriptionSixth') },
        { icon: <StyledcomponentsOriginal size="56" />, name: 'StyledComponents', description: t('DescriptionTwentyth') },
        { icon: <GithubOriginal size="56" />, name: 'GitHub', description: t('DescriptionSeventh') },
        { icon: <GitOriginal size="56" />, name: 'Git', description: t('DescriptionEighth') },
        { icon: <ReactOriginal size="56" />, name: 'React', description: t('DescriptionNinth') },
        { icon: <VitejsOriginal size="56" />, name: 'Vite.Js', description: t('DescriptionTenth') },
        { icon: <NextjsOriginal size="56" />, name: 'Next.Js', description: t('DescriptionEleventh') },
        { icon: <LaravelOriginal size="56" />, name: 'Laravel', description: t('DescriptionTwelfth') },
        { icon: <PostgresqlOriginal size="56" />, name: 'PostgreSql', description: t('DescriptionThirteenth') },
        { icon: <MariadbOriginal size="56" />, name: 'MariaDB', description: t('DescriptionFourteenth') },
        { icon: <PrismaOriginal size="56" />, name: 'Prisma', description: t('DescriptionFifteenth') },
        { icon: <ExpressOriginal size="56" />, name: 'Express', description: t('DescriptionSixteenth') },
        { icon: <DockerOriginal size="56" />, name: 'Docker', description: t('DescriptionSeventeenth') },
        { icon: <AmazonwebservicesOriginalWordmark size="56" />, name: 'Aws', description: t('DescriptionEighteenth') },
        { icon: <ElectronOriginal size="56" />, name: 'Electron', description: t('DescriptionNineteenth') },
    ];

    useReveal(skillsRef, [
        { ref: titleSkillsRef, from: { y: 60 } },
        { ref: gridSkillsRef, from: { y: 40, scale: 0.96 }, delay: 0.15 },
    ]);

    // Abre/fecha o <dialog> nativo conforme a habilidade selecionada
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (selectedSkill && !dialog.open) dialog.showModal();
        if (!selectedSkill && dialog.open) dialog.close();
    }, [selectedSkill]);

    const loadMoreSkills = () => setVisibleSkills((prev) => prev + 3);

    return (
        <section className={`section ${styles.skills}`} id="skills" ref={skillsRef}>
            <div className="container">
                <div className={`${styles.head} reveal`} ref={titleSkillsRef}>
                    <span className="eyebrow">02 / {t('Hfourth')}</span>
                    <h4 className="sectionTitle">{t('Hfourth')}</h4>
                </div>

                <div className={`${styles.grid} reveal`} ref={gridSkillsRef}>
                    {skillsData.slice(0, visibleSkills).map((skill, index) => (
                        <button
                            key={skill.name}
                            type="button"
                            className={styles.tile}
                            style={{ animationDelay: `${(index % 3) * 90}ms` }}
                            onClick={() => setSelectedSkill(skill)}
                        >
                            <span className={styles.icon}>{skill.icon}</span>
                            <span className={styles.name}>{skill.name}</span>
                            <span className={styles.desc}>{clean(skill.description)}</span>
                        </button>
                    ))}
                </div>

                {visibleSkills < skillsData.length && (
                    <div className={styles.more}>
                        <button className="btn btnGhost" type="button" onClick={loadMoreSkills}>
                            {t('ButtonPlus')}
                            <span className={styles.count}>{visibleSkills}/{skillsData.length}</span>
                        </button>
                    </div>
                )}
            </div>

            <dialog
                ref={dialogRef}
                className={styles.dialog}
                onClose={() => setSelectedSkill(null)}
                onClick={(e) => { if (e.target === e.currentTarget) setSelectedSkill(null); }}
            >
                {selectedSkill && (
                    <div className={styles.dialogBody}>
                        <span className={styles.dialogIcon}>{selectedSkill.icon}</span>
                        <h5 className={styles.dialogTitle}>{selectedSkill.name}</h5>
                        <p className={styles.dialogText}>{clean(selectedSkill.description)}</p>
                        <button className="btn btnGhost" type="button" onClick={() => setSelectedSkill(null)}>
                            {t('ButtonClose')}
                        </button>
                    </div>
                )}
            </dialog>
        </section>
    );
}
