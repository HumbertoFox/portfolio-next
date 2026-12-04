import HeaderComponentClient from '@/components/header/index-client';
import logoDefault from '@/components/images/default-LOGOBFN.png';
import { getBlobUrl } from '@/lib/blob';

export default async function HeaderComponent() {
    const logo = await getBlobUrl('logo/', 'LOGOBFN.png', logoDefault.src);

    return <HeaderComponentClient logoPerfil={logo} />;
}
