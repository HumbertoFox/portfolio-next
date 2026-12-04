import FooterComponentClient from '@/components/footer/index-client';
import logoDefault from '@/components/images/default-LOGOBFN.png';
import { getBlobUrl } from '@/lib/blob';

export default async function FooterComponent() {
    const logo = await getBlobUrl('logo/', 'LOGOBFN.png', logoDefault.src);

    return <FooterComponentClient logoPerfil={logo} />;
}
