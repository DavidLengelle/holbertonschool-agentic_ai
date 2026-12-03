export default function Button({ href, children, variant = "primary" }) {
    let buttonClass = "px-4 py-2 font-semibold rounded-md transition";

    if (variant === "primary") {
        buttonClass += " bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40";
    }

    if (variant === "secondary") {
        buttonClass += " border border-slate-800 bg-slate-950 hover:bg-slate-900";
    }

    return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
            {children}
        </a>
    );
}
