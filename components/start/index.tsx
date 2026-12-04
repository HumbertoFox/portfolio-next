import StartComponentClient from '@/components/start/index-client';
import imageDefault from '@/components/images/default-perfil.png';
import { getBlobUrl } from '@/lib/blob';

export default async function StartComponent() {
    const foto = await getBlobUrl('profile/', 'foto-perfilSFO.png', imageDefault.src);

    return <StartComponentClient fotoPerfil={foto} />;
}
