import type { Project } from '@/app/types';

/**
 * ➕ PARA ADICIONAR UM PROJETO: copie um bloco abaixo, cole no array e edite.
 *    As tags e o filtro por tecnologia são gerados sozinhos a partir de `stack`.
 *    Para usar capa: coloque a imagem em /public/projects e informe `image: '/projects/nome.png'`.
 */
export const projects: Project[] = [
    {
        id: 'nextjs-auth-sidebar-shadcn',
        title: 'Projeto App Next.js Kits Starter',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind, TypeScript PosgreSQL e Neon.',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind, TypeScript PostgreSQL and Neon.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript', 'PostgreSQL', 'Neon'],
        github: 'https://github.com/HumbertoFox/nextjs-auth-sidebar-shadcn',
        live: 'https://nextjs-auth-sidebar-shadcn.vercel.app/',
        featured: true,
    },
    {
        id: 'project-bfn-mlu-next-app',
        title: 'Projeto pessoal Lance Único Criptomoeda',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, API PayPal, Tailwind, TypeScript, PostgreSQL e Neon.',
            en: 'Project developed using Next.js framework, Shadcn.ui, PayPal API, Tailwind, TypeScript, PostgreSQL and Neon.',
        },
        stack: ['Next.js', 'Shadcn/ui', 'PayPal API', 'Tailwind', 'TypeScript', 'PostgreSQL', 'Neon'],
        github: 'https://github.com/HumbertoFox/bfn-mlu-next-app',
        live: 'https://bfn-mlu-next-app.vercel.app/',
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
        id: 'neninstalacoes-next',
        title: 'Projeto App Next.js Nen Instalações',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Shadcn.ui, Tailwind e TypeScript',
            en: 'Project developed with Next.js framework, Shadcn.ui, Tailwind and TypeScript',
        },
        stack: ['Next.js', 'Shadcn/ui', 'Tailwind', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/neninstalacoes',
        live: 'https://neninstalacoes.vercel.app/',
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
        id: 'project-jogolivre-br',
        title: 'Projeto App Next.js Jogo Livre Br',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Tailwind e TypeScript.',
            en: 'Project developed with Next.js framework, Tailwind and TypeScript.',
        },
        stack: ['Next.js', 'Tailwind', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/jogolivre-br',
        live: 'https://jogolivre-br.vercel.app/',
    },
    {
        id: 'project-jr-promoter-cred',
        title: 'Projeto App Next.js JR Promoter Cred',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Tailwind e TypeScript.',
            en: 'Project developed using Next.js framework, Tailwind and TypeScript.',
        },
        stack: ['Next.js', 'Tailwind', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/jr-promoter-cred',
        live: 'https://jr-promoter-cred.vercel.app/',
    },
    {
        id: 'project-betofoxnet-info',
        title: 'Projeto BetoFoxNet Info',
        description: {
            pt: 'Projeto desenvolvido com Framework Next.Js, Css e TypeScript.',
            en: 'Project developed with Next.js framework, Css and TypeScript. ',
        },
        stack: ['Next.js', 'CSS', 'TypeScript'],
        github: 'https://github.com/HumbertoFox/BetoFoxNet_Info',
        live: 'https://betofoxnet-info.vercel.app/',
    },
];
