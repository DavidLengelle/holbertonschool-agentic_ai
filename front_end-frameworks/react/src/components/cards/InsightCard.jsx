export default function InsightCard({ insight, index }) {
    let cardClass = "group relative min-h-80 rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40 overflow-hidden";

    if (index === 0) {
        cardClass += " sm:col-span-2";
    }

    return (
        <article className={cardClass}>
            <img
                className="absolute inset-0 w-full h-full object-cover opacity-50 transition duration-500 group-hover:scale-110 group-hover:opacity-75"
                src={insight.image}
                alt={insight.title}
                loading="lazy"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black via-black/70 to-transparent" />
            <div className="relative z-10 min-h-80 p-6 flex flex-col justify-end items-start text-start">
                <span className="px-4 py-2 flex items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
                    {insight.category}
                </span>
                <h3 className="mt-2 text-2xl font-bold">
                    {insight.title}
                </h3>
                <p className="max-w-sm mt-1 text-sm text-slate-500">
                    {insight.description}
                </p>
            </div>
        </article>
    );
}
