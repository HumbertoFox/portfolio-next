import { getRequestConfig } from 'next-intl/server';
import { cookies } from 'next/headers';

export default getRequestConfig(async () => {
    const cookieLocale = (await cookies()).get('portfolioLocale')?.value;
    const locale = cookieLocale === 'en' ? 'en' : 'pt';
    return {
        locale,
        messages: (await import(`../messages/${locale}.json`)).default
    };
});
