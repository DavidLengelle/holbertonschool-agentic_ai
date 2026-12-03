import { useState } from "react";
import { AtSign, FolderCode, Mail, Sparkles, User, Users } from "lucide-react";
import Badge from "../components/Badge.jsx";

const emptyForm = {
    name: "",
    email: "",
    message: ""
};

const defaultFeedback = "Please fill all required fields.";

export default function Contact() {
    const [formData, setFormData] = useState(emptyForm);
    const [isSending, setIsSending] = useState(false);
    const [feedback, setFeedback] = useState(defaultFeedback);

    const isNameValid = formData.name.trim().length >= 2;
    const isEmailValid = formData.email.includes("@") && formData.email.includes(".");
    const isMessageValid = formData.message.trim().length >= 10;
    const isFormValid = isNameValid && isEmailValid && isMessageValid;

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));
        setFeedback(defaultFeedback);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!isFormValid) {
            return;
        }

        setIsSending(true);
        setFeedback("Sending message...");

        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSending(false);
        setFeedback("Your message has been sent successfully.");
        setFormData(emptyForm);

        setTimeout(() => setFeedback(defaultFeedback), 9000);
    }

    function getFieldClass(isValid) {
        let fieldClass = "px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition";

        if (isValid) {
            fieldClass += " focus:border-violet-500";
        } else {
            fieldClass += " focus:border-red-500";
        }

        return fieldClass;
    }

    let buttonClass = "w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition";

    if (isFormValid && !isSending) {
        buttonClass += " hover:bg-violet-600 cursor-pointer";
    } else {
        buttonClass += " opacity-60 cursor-not-allowed";
    }

    return (
        <section id="contact-section" className="relative py-24 flex flex-col items-center border-b border-slate-900 overflow-hidden">
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_10%,rgba(168,85,247,0.35),transparent_32%),radial-gradient(circle_at_85%_60%,rgba(59,130,246,0.25),transparent_28%),linear-gradient(135deg,#1e1238_0%,#0f172a_45%,#020617_100%)]" />
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
            <div className="absolute inset-x-0 bottom-0 h-48 pointer-events-none bg-linear-to-b from-transparent to-black" />
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_40%,transparent_0%,rgba(2,6,23,0.45)_75%)]" />
            <div className="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
                <Badge>Start your AI journey</Badge>
                <h2 className="max-w-4xl text-5xl md:text-7xl font-black tracking-tight leading-none">
                    Ready to Explore
                    <span className="block text-violet-300">
                        Agentic AI?
                    </span>
                </h2>
                <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
                    <a href="https://www.holbertonschool.fr/rejoindre-lhippocamp" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40 transition">
                        Enroll at Holberton School →
                    </a>
                    <a href="https://www.holbertonschool.fr/admission" target="_blank" rel="noopener noreferrer" className="px-4 py-2 font-semibold rounded-md border border-slate-800 bg-slate-950 hover:bg-slate-900 transition">
                        Need more information?
                    </a>
                </div>
                <ul className="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
                    <li className="flex items-center gap-2">
                        <FolderCode className="size-4 text-violet-500" />
                        Project-based learning
                    </li>
                    <li className="flex items-center gap-2">
                        <Users className="size-4 text-violet-500" />
                        Peer learning environment
                    </li>
                    <li className="flex items-center gap-2">
                        <Sparkles className="size-4 text-violet-500" />
                        AI-powered workflows
                    </li>
                </ul>
                <form onSubmit={handleSubmit} className="w-full max-w-2xl mt-8 p-8 flex flex-col items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40">
                    <div className="w-full flex flex-col gap-2">
                        <label htmlFor="name" className="ms-2 flex items-center gap-2 text-sm font-semibold">
                            <User className="size-4 text-violet-500" />
                            Full name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Your full name..."
                            value={formData.name}
                            onChange={handleChange}
                            autoComplete="off"
                            required
                            className={getFieldClass(isNameValid)}
                        />
                    </div>
                    <div className="w-full flex flex-col gap-2">
                        <label htmlFor="email" className="ms-2 flex items-center gap-2 text-sm font-semibold">
                            <AtSign className="size-4 text-violet-500" />
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            autoComplete="off"
                            required
                            className={getFieldClass(isEmailValid)}
                        />
                    </div>
                    <div className="w-full flex flex-col gap-2">
                        <label htmlFor="message" className="ms-2 flex items-center gap-2 text-sm font-semibold">
                            <Mail className="size-4 text-violet-500" />
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Tell us about your project or learning goals!"
                            value={formData.message}
                            onChange={handleChange}
                            autoComplete="off"
                            required
                            className={`${getFieldClass(isMessageValid)} min-h-32 resize-none`}
                        />
                    </div>
                    <button type="submit" disabled={!isFormValid || isSending} className={buttonClass}>
                        {isSending ? "Sending..." : "Send message"}
                    </button>
                    <p className="min-h-5 text-sm text-slate-500 transition">
                        {feedback}
                    </p>
                </form>
            </div>
        </section>
    );
}
