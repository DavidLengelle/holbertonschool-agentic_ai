import { BrainCircuit } from "lucide-react";

export default function Brand({ href = "#top" }) {
    return (
        <a href={href} className="flex items-center gap-2 font-bold">
            <span className="size-7 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
                <BrainCircuit className="size-4 text-white" />
            </span>
            <span>Agentic AI</span>
        </a>
    );
}
