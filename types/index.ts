import type { JSX, RefObject } from 'react';

export interface Skill {
    icon: JSX.Element;
    name: string;
    description: string;
};

export interface SocialComponentProps {
    socialRef?: RefObject<HTMLDivElement | null>;
};

export type Locale = 'pt' | 'en';

export interface Project {
    /** Identificador único (usado como key). */
    id: string;
    title: string;
    /** Descrição curta em cada idioma. */
    description: Record<Locale, string>;
    /** Tecnologias — alimentam as tags e o filtro automaticamente. */
    stack: string[];
    github?: string;
    live?: string;
    /** Imagem de capa opcional: caminho em /public (ex.: '/projects/meu-app.png') ou URL do Vercel Blob. */
    image?: string;
    /** Mostra o selo "destaque" e ordena o projeto primeiro. */
    featured?: boolean;
    /** Marca o projeto como "em construção". */
    wip?: boolean;
};
