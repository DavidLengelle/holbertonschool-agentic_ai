import { useEffect, useState } from "react";
import SectionBadge from "../ui/SectionBadge.jsx";
import SectionTitle from "../ui/SectionTitle.jsx";
import InsightCard from "../cards/InsightCard.jsx";
import { getInsights } from "../../services/insightsService.js";

export default function Insights() {
    const [insights, setInsights] = useState([]);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        async function loadInsights() {
            try {
                const data = await getInsights();
                setInsights(data);
            } catch (error) {
                setErrorMessage("Unable to load insights at the moment...");
                console.error(error);
            }
        }

        loadInsights();
    }, []);

    return (
        <section id="insights-section" className="scroll-mt-24 relative pb-24 flex flex-col items-center border-b border-slate-900 bg-black overflow-hidden">
            <div className="relative max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
                <SectionBadge>Insights</SectionBadge>
                <SectionTitle highlight="Through real-world scenes">
                    Explore Agentic AI
                </SectionTitle>
                <div className="w-full mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {errorMessage && (
                        <p className="text-sm text-slate-500">
                            {errorMessage}
                        </p>
                    )}
                    {!errorMessage && insights.map((insight, index) => (
                        <InsightCard key={insight.title} insight={insight} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
