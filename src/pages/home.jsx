import { ThemeToggle } from "../components/ThemeToggle"
import { StarBackground } from "../components/StarBackground"
import { NavBar } from "../components/NavBar"
import { HeroSection } from "../components/HeroSection"
import { AboutSection } from "@/components/AboutSection";

export const Home = () => {
    return <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
        {/*THEME TOGGLE*/}
        
        <ThemeToggle/>

        {/*BACKGROUND*/}

        <StarBackground/>


        {/*NAV BAR*/}

        <NavBar/>


        {/*Main content*/}

        <main>
            <HeroSection/>
            <AboutSection/>
        </main>
    </div>
}