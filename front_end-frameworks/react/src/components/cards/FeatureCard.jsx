export default function FeatureCard({ icon: Icon, title, description }) {
    return (
        <article className="p-8 flex flex-col items-start gap-4 text-start rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
            <div className="size-8 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
                <Icon className="size-5" />
            </div>
            <h3 className="text-sm font-bold">
                {title}
            </h3>
            <p className="-mt-3 text-sm text-slate-500">
                {description}
            </p>
        </article>
    );
}
