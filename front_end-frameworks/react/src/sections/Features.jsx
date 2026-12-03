import Badge from "../components/Badge.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import features from "../data/features.js";

export default function Features() {
    return (
        <section id="features-section" className="scroll-mt-24 relative pb-24 flex flex-col items-center bg-black overflow-hidden">
            <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
                <Badge>Features</Badge>
                <h2 className="max-w-4xl text-4xl md:text-5xl font-black tracking-tight leading-none">
                    Everything you need to build
                    <span className="block text-violet-300">
                        With powerful AI agents
                    </span>
                </h2>
                <div className="w-full mt-12 grid md:grid-cols-3 gap-8">
                    {features.map((feature) => (
                        <FeatureCard
                            key={feature.title}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
