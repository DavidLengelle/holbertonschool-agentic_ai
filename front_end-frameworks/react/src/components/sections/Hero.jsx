import StatCard from "../cards/StatCard.jsx";
import BackgroundEffects from "../ui/BackgroundEffects.jsx";
import Button from "../ui/Button.jsx";
import SectionBadge from "../ui/SectionBadge.jsx";

const stats = [
    { value: "10K+", label: "Active agents" },
    { value: "99.9%", label: "Uptime" },
    { value: "50M+", label: "Tasks automated" },
    { value: "24/7", label: "Support" }
];

export default function Hero() {
    return (
        <section id="hero-section" className="relative pt-36 pb-24 flex flex-col items-center border-b border-slate-900 bg-slate-950 overflow-hidden">
            <BackgroundEffects />
            <div className="relative max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
                <SectionBadge>The future of coding</SectionBadge>
                <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
                    Build smarter workflows
                    <span className="block text-violet-300">
                        with Agentic AI
                    </span>
                </h1>
                <p className="max-w-2xl text-sm md:text-base text-slate-300">
                    Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                    <Button href="https://www.holbertonschool.fr/">
                        Start learning with Holberton School →
                    </Button>
                    <Button href="https://www.holbertonschool.fr/methodologie" variant="secondary">
                        Methodology
                    </Button>
                </div>
                <div className="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat) => (
                        <StatCard key={stat.label} value={stat.value} label={stat.label} />
                    ))}
                </div>
            </div>
        </section>
    );
}
