import FooterComponentClient from '@/app/components/footer/index-client';
import logoDefault from '@/app/components/images/default-LOGOBFN.png';
import { getBlobUrl } from '@/app/lib/blob';

export default async function FooterComponent() {
    const logo = await getBlobUrl('logo/', 'LOGOBFN.png', logoDefault.src);

    return <FooterComponentClient logoPerfil={logo} />;
}
