import AboutComponent from '@/app/components/about';
import FooterComponent from '@/app/components/footer';
import HeaderComponent from '@/app/components/header';
import ProjectComponent from '@/app/components/projects';
import SkillsComponent from '@/app/components/skills';
import StartComponent from '@/app/components/start';

export default function Home() {
    return (
        <>
            <HeaderComponent />
            <main>
                <StartComponent />
                <AboutComponent />
                <SkillsComponent />
                <ProjectComponent />
            </main>
            <FooterComponent />
        </>
    );
}
