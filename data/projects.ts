import type { Project } from '@/types';

/**
 * ➕ PARA ADICIONAR UM PROJETO: copie um bloco abaixo, cole no array e edite.
 *    As tags e o filtro por tecnologia são gerados sozinhos a partir de `stack`.
 *    Para usar capa: coloque a imagem em /public/projects e informe `image: '/projects/nome.png'`.
 */
export const projects: Project[] = [
    {
        id: 'neninstalacoes-next',
        title: 'Projeto App Next.js Starter Kit',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind, TypeScript e PostgreSql.',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind, TypeScript and PostgreSql.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript', 'PostgreSQL'],
        github: 'https://github.com/HumbertoFox/neninstalacoes',
        live: 'https://neninstalacoes.vercel.app/',
        featured: true,
    },
    {
        id: 'nextjs-auth-sidebar-shadcn',
        title: 'Projeto App Next.js Kits Starter',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind, TypeScript e Neon.',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind, TypeScript and Neon.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript', 'Neon'],
        github: 'https://github.com/HumbertoFox/nextjs-auth-sidebar-shadcn',
        live: 'https://nextjs-auth-sidebar-shadcn.vercel.app/',
        featured: true,
    },
    {
        id: 'project-nextjs-dolbytec',
        title: 'Projeto App Next.js Dolbytec',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind e TypeScript.',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind and TypeScript.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/dolbytec',
        live: 'https://dolbytec.vercel.app/',
    },
    {
        id: 'project-bfn-mlu-next-app',
        title: 'Projeto pessoal Lance Único Criptomoeda',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, API PayPal, Tailwind, TypeScript e PostgreSql.',
            en: 'Project developed using Next.js framework, Shadcn.ui, PayPal API, Tailwind, TypeScript and PostgreSql.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'PayPal API', 'Tailwind', 'TypeScript', 'PostgreSQL'],
        github: 'https://github.com/HumbertoFox/bfn-mlu-next-app',
        live: 'https://bfn-mlu-next-app.vercel.app/',
    },
    {
        id: 'project-pokedex',
        title: 'Projeto de Teste Dev em Dobro PokéDex',
        description: {
            pt: 'Projeto desenvolvido com HTML, CSS, JavaScript, API, React + Vite.',
            en: 'Project developed with HTML, CSS, JavaScript, API, React + Vite.',
        },
        stack: ['React', 'Vite', 'JavaScript', 'HTML', 'CSS'],
        github: 'https://github.com/HumbertoFox/exercicio-quest05',
        live: 'https://exercicio-quest05.vercel.app/',
    },
    {
        id: 'project-aquarela-colegio-curso',
        title: 'Projeto App Next.js Aquarela Colégio e Curso',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind e TypeScript.',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind and TypeScript.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/aquarela-colegio-curso',
        live: 'https://aquarela-colegio-curso.vercel.app/',
    },
    {
        id: 'filmes-app',
        title: 'Projeto de teste Consumo de API Filmes',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Tailwind e TypeScript.',
            en: 'Project developed using Next.js framework, Tailwind and TypeScript.',
        },
        stack: ['Next.js', 'Tailwind', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/films-app/',
        live: 'https://films-app-betofoxnet-info-projects.vercel.app/',
    },
    {
        id: 'nextjs-start-kit',
        title: 'Projeto App Next.js Start Kits',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind, TypeScript e PostgreSql.',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind, TypeScript and PostgreSql.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript', 'PostgreSQL'],
        github: 'https://github.com/HumbertoFox/nextjs-start-kit',
        live: 'https://nextjs-start-kit-pi.vercel.app/',
    },
];
