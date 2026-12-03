export default function SectionTitle({ children, highlight, size = "default" }) {
    let titleClass = "max-w-4xl font-black tracking-tight leading-none";

    if (size === "default") {
        titleClass += " text-4xl md:text-5xl";
    }

    if (size === "large") {
        titleClass += " text-5xl md:text-7xl";
    }

    return (
        <h2 className={titleClass}>
            {children}
            <span className="block text-violet-300">
                {highlight}
            </span>
        </h2>
    );
}
