import { BrainCircuit } from "lucide-react";

export default function Header() {
  return (<header className="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
    <div className="max-w-6xl mx-auto h-14 px-6 flex items-center justify-between">
      <a href="#top" className="flex items-center gap-2 font-bold">
        <span className="size-7 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
          <BrainCircuit className="size-4 text-white" />
        </span>
        <span>Agentic AI</span>
      </a>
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
        <a href="https://www.holbertonschool.fr/rejoindre-lhippocamp" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40">
          Enroll now
        </a>
      </nav>
    </div>
  </header>
  );
}
