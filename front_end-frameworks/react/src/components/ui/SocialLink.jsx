export default function SocialLink({ href, label, iconClassName }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="size-8 flex items-center justify-center rounded-md border border-slate-800 bg-slate-950 hover:bg-violet-500 shadow-xl shadow-slate-950/40 hover:shadow-violet-500/40 transition">
            <i className={iconClassName} />
        </a>
    );
}
