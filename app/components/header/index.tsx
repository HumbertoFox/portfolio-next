import HeaderComponentClient from '@/app/components/header/index-client';
import logoDefault from '@/app/components/images/default-LOGOBFN.png';
import { getBlobUrl } from '@/app/lib/blob';

export default async function HeaderComponent() {
    const logo = await getBlobUrl('logo/', 'LOGOBFN.png', logoDefault.src);

    return <HeaderComponentClient logoPerfil={logo} />;
}
