import AboutComponent from '@/components/about';
import FooterComponent from '@/components/footer';
import HeaderComponent from '@/components/header';
import ProjectComponent from '@/components/projects';
import SkillsComponent from '@/components/skills';
import StartComponent from '@/components/start';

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
