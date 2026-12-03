import Brand from "../ui/Brand.jsx";
import Button from "../ui/Button.jsx";

export default function Header() {
    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
            <div className="max-w-6xl mx-auto h-14 px-6 flex items-center justify-between">
                <Brand />
                <nav className="flex items-center gap-8">
                    <ul className="hidden md:flex items-center gap-8">
                        <li>
                            <a href="#about-section" className="text-sm text-slate-300 hover:text-white">
                                About
                            </a>
                        </li>
                        <li>
                            <a href="#features-section" className="text-sm text-slate-300 hover:text-white">
                                Features
                            </a>
                        </li>
                        <li>
                            <a href="#insights-section" className="text-sm text-slate-300 hover:text-white">
                                Insights
                            </a>
                        </li>
                        <li>
                            <a href="#contact-section" className="text-sm text-slate-300 hover:text-white">
                                Contact
                            </a>
                        </li>
                    </ul>
                    <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
                        Enroll now
                    </Button>
                </nav>
            </div>
        </header>
    );
}
