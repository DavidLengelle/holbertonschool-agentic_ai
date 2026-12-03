import { BrainCircuit } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="px-6 bg-black">
            <div className="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
                <div className="md:col-span-2 flex flex-col items-start gap-4">
                    <a href="#top" className="flex items-center gap-2 font-bold">
                        <span className="size-7 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
                            <BrainCircuit className="size-4 text-white" />
                        </span>
                        <span>Agentic AI</span>
                    </a>
                    <p className="text-xs text-slate-500">
                        Explore the future of development with Agentic AI.
                    </p>
                    <ul className="flex items-center gap-2">
                        <li>
                            <a href="https://www.instagram.com/holbertonfrance/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="size-8 flex items-center justify-center rounded-md border border-slate-800 bg-slate-950 hover:bg-violet-500 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition">
                                <i className="bi bi-instagram" />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.tiktok.com/@holbertonfrance" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="size-8 flex items-center justify-center rounded-md border border-slate-800 bg-slate-950 hover:bg-violet-500 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition">
                                <i className="bi bi-tiktok" />
                            </a>
                        </li>
                        <li>
                            <a href="https://x.com/HolbertonFRA" target="_blank" rel="noopener noreferrer" aria-label="X" className="size-8 flex items-center justify-center rounded-md border border-slate-800 bg-slate-950 hover:bg-violet-500 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition">
                                <i className="bi bi-twitter-x" />
                            </a>
                        </li>
                        <li>
                            <a href="https://www.youtube.com/@HolbertonFrance" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="size-8 flex items-center justify-center rounded-md border border-slate-800 bg-slate-950 hover:bg-violet-500 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition">
                                <i className="bi bi-youtube" />
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="mb-4 text-sm font-bold">
                        Navigation
                    </h3>
                    <ul className="flex flex-col items-start gap-2 text-xs text-slate-500">
                        <li>
                            <a href="#hero-section" className="hover:text-slate-50">
                                Hero section
                            </a>
                        </li>
                        <li>
                            <a href="#about-section" className="hover:text-slate-50">
                                About
                            </a>
                        </li>
                        <li>
                            <a href="#features-section" className="hover:text-slate-50">
                                Features
                            </a>
                        </li>
                        <li>
                            <a href="#insights-section" className="hover:text-slate-50">
                                Insights
                            </a>
                        </li>
                        <li>
                            <a href="#contact-section" className="hover:text-slate-50">
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="mb-4 text-sm font-bold">
                        Holberton School
                    </h3>
                    <ul className="flex flex-col items-start gap-2 text-xs text-slate-500">
                        <li>
                            <a href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                                About
                            </a>
                        </li>
                        <li>
                            <a href="https://www.holbertonschool.fr/methodologie" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                                Methodology
                            </a>
                        </li>
                        <li>
                            <a href="https://www.holbertonschool.fr/a-propos" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                                Story
                            </a>
                        </li>
                        <li>
                            <a href="https://www.holbertonschool.fr/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                                Agenda
                            </a>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="mb-4 text-sm font-bold">
                        Curriculum
                    </h3>
                    <ul className="flex flex-col items-start gap-2 text-xs text-slate-500">
                        <li>
                            <a href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                                Bachelor
                            </a>
                        </li>
                        <li>
                            <a href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                                Program
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-2 text-xs text-slate-500 border-t border-slate-900">
                <p>
                    © {currentYear}{" "}
                    <a href="https://github.com/davidlengelle" target="_blank" rel="noopener noreferrer" className="hover:text-slate-50">
                        David Lengellé
                    </a>
                </p>
                <p>
                    Built for the Holberton School Front-end Frameworks curriculum.
                </p>
            </div>
        </footer>
    );
}
