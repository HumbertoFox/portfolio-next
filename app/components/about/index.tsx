import AboutComponentClient from '@/app/components/about/index-client';
import imageDefault from '@/app/components/images/default-perfil.png';
import { getBlobUrl } from '@/app/lib/blob';

export default async function AboutComponent() {
    const foto = await getBlobUrl('profile/', 'foto-perfilCF.png', imageDefault.src);

    return <AboutComponentClient fotoPerfil={foto} />;
}
