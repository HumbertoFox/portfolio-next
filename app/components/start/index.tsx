import StartComponentClient from '@/app/components/start/index-client';
import imageDefault from '@/app/components/images/default-perfil.png';
import { getBlobUrl } from '@/app/lib/blob';

export default async function StartComponent() {
    const foto = await getBlobUrl('profile/', 'foto-perfilSFO.png', imageDefault.src);

    return <StartComponentClient fotoPerfil={foto} />;
}
