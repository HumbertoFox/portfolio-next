import AboutComponentClient from '@/components/about/index-client';
import imageDefault from '@/components/images/default-perfil.png';
import { getBlobUrl } from '@/lib/blob';

export default async function AboutComponent() {
    const foto = await getBlobUrl('profile/', 'foto-perfilCF.png', imageDefault.src);

    return <AboutComponentClient fotoPerfil={foto} />;
}
