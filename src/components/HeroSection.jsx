import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
    return (
        <section id="hero" 
        className="relative min-h-screen flex flex-col items-center justify-center px-4">
            <div className="container max-w-4xl mx-auto text-center z-10">
                <div className="space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                        <span className="opacity-0 animate-fade-in">Hi, I'm </span>
                        <span className="text-primary opacity-0 animate-fade-in-delay-1">
                            {""}
                            Abhinav</span>
                        <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2"> Krishna TS</span>   
                    </h1>

                    <p className="text-lg mb:text-xl text-muted-foreground max-2-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                        I Create  Minecraft Mods and Plugins, Discord Bots and More!. With a Passion for Coding and a Knack for Problem-Solving, I Craft Unique Experiences that Stand Out in the Crowd. As a Computer Science Student, I Bring a Fresh Perspective to Every Project I Undertake. 
                    </p>

                    <div>
                        <a href="#projects" className="pt-1 cosmic-button opacity-0 animate-fade-in-delay-4 ">
                            My Projects
                        </a>
                    </div>
                </div>
            </div>

            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
                <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
                <ArrowDown className="h-5 w-5 text-primary"/>
            </div>
        </section>
    );
};
