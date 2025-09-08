import { useEffect, useState } from "react"
import { cn } from "../lib/utils"
import { Menu, X } from "lucide-react";

const navItems = [
    {
        name: "Home",
        href: "#hero"
    },    
    {
        name: "About",
        href: "#about"
    },    
    {
        name: "Skills",
        href: "#skils"
    },
    {
        name: "Contact",
        href: "#contact"
    },
    {
        name: "Projects",
        href: "#projects"
    },
]



export const NavBar = () => {
    const [isScrolled, setisScrolled] = useState(false);
    const [isMenuOpen, setisMenuOpen] = useState(false);   

    useEffect(() => {

        const handleScroll = () =>{
            setisScrolled(window.scrollY > 10);
        }


        window.addEventListener("scroll", handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, []
)
    return (
    <nav className={cn("fixed w-full z-0 transition-all duration-300", 
        isScrolled ? "py-3 bg-background/80 backdrop-blur-md shadow-xs" : "py-5"
    )}>

    <div className="container flex items-center justify-between">
        <a className="text-xl font-bold text-primary flex items-center">
            <span className="relative z-10">
                <span className="text-glow text-foreground">Abhinav</span> PortFolio
            </span>
        </a>
    
    {/* desktop nav */}
        <div className="hidden md:flex space-x-8">
            {navItems.map((item    ) => (
                <a key={item.name} href={item.href} className="text-foreground/80 hover-text-primary transition-color duration-300 font-medium">
                    {item.name}
                </a>
            ))}
        </div>

   
     {/* mobile nav */}

        <button onClick={() => setisMenuOpen(!isMenuOpen)}  
        className="md:hidden p-2 text-foreground z-50"
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}>
        
        {isMenuOpen ? <X size={24}/> : <Menu size={24}/>}
        
        </button>

        <div className={cn("fixed inset-0 bg-background/90 backdrop-blur-md z-40 flex flex-col items-center justify-center",
            "transition-all duration-300 mb:hidden",
            isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}> 
            <div className="flex flex-col space-y-0 text-xl">
                {navItems.map((item, key) => (
                    <a 
                    key={key} 
                    href={item.href} 
                    className="text-foreground/80 hover:text-primary transition-color duration-300 font-medium"
                    onClick={() => setisMenuOpen(false)}
                    >

                    {item.name}
                    </a>
                ))}
            </div>
        </div>

    
    </div>

    </nav>
)

}