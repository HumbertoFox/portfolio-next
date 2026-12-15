import Link from 'next/link';
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6';
import type { SocialComponentProps } from '@/app/types';
import styles from './styles.module.css';

const links = [
    { href: 'https://www.linkedin.com/in/humberto-ribeiro-sales/', label: 'LinkedIn', Icon: FaLinkedinIn },
    { href: 'https://github.com/HumbertoFox/', label: 'GitHub', Icon: FaGithub },
    { href: 'https://www.instagram.com/betofoxnet_info/', label: 'Instagram', Icon: FaInstagram },
    { href: 'https://api.whatsapp.com/send/?phone=5581988075408&text&type=phone_number&app_absent=0', label: 'WhatsApp', Icon: FaWhatsapp },
];

export default function SocialComponent({ socialRef }: SocialComponentProps) {
    return (
        <div className={socialRef ? `${styles.social} reveal` : styles.social} ref={socialRef}>
            {links.map(({ href, label, Icon }) => (
                <Link key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                    <Icon />
                </Link>
            ))}
        </div>
    );
}
