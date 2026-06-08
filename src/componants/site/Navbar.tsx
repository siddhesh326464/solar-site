import { motion } from "motion/react";
import { Sun, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const links = [
    { label: "होम", href: "#home" },
    { label: "प्रोजेक्ट्स", href: "#projects" },
    { label: "गॅलरी", href: "#gallery" },
    { label: "प्रोडक्ट्स", href: "#products" },
    { label: "सबसिडी", href: "#subsidy" },
    { label: "संपर्क", href: "#contact" },
];

export function Navbar() {
    return (
        <>
            <div className="bg-gradient-sky text-primary-foreground text-sm">
                <div className="container mx-auto flex items-center justify-between gap-3 px-4 py-2">
                    <p className="flex items-center gap-2">
                        <Sun className="h-4 w-4 text-accent animate-sun-pulse" />
                        <span className="hidden sm:inline">घरपोच मोफत भेट उपलब्ध</span>
                        <span className="sm:hidden">मोफत भेट</span>
                    </p>
                    <a
                        href="tel:+919999999999"
                        className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1 font-semibold text-accent-foreground transition hover:scale-105"
                    >
                        <Phone className="h-3.5 w-3.5" /> Call Now
                    </a>
                </div>
            </div>
            <motion.header
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl"
            >
                <div className="container mx-auto flex items-center justify-between px-4 py-3">
                    <a href="#home" className="flex items-center gap-3">
                        <img src={logo} alt="Sun & Shine Enterprises" className="h-11 w-11" width={44} height={44} />
                        <div className="leading-tight">
                            <p className="font-display text-lg font-bold text-primary">Sun &amp; Shine</p>
                            <p className="text-[11px] uppercase tracking-widest text-muted-foreground">Enterprises</p>
                        </div>
                    </a>
                    <nav className="hidden items-center gap-7 md:flex">
                        {links.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                className="story-link text-sm font-medium text-foreground/80 transition hover:text-accent"
                            >
                                {l.label}
                            </a>
                        ))}
                    </nav>
                    <a
                        href="#contact"
                        className="hidden rounded-full bg-gradient-sun px-5 py-2 text-sm font-semibold text-primary shadow-glow transition hover:scale-105 md:inline-flex"
                    >
                        मोफत कोटेशन
                    </a>
                </div>
            </motion.header>
        </>
    );
}
