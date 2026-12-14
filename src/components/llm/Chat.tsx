import React from "react";
import ReactMarkdown from "react-markdown";
import { useTranslation } from "react-i18next";
import { Sparkles } from "lucide-react";

const SUPABASE_FUNCTION_URL =
    "https://iijyrqhrqkpgyjtdxzik.supabase.co/functions/v1/portfolio-bot";

const Chat = () => {
    const { t } = useTranslation();
    const [response, setResponse] = React.useState<string>("");
    const [prompt, setPrompt] = React.useState<string>("");
    const [isLoading, setIsLoading] = React.useState<boolean>(false);

    const suggestions = t("chat.suggestions", { returnObjects: true }) as string[];

    async function ask(question: string) {
        const text = question.trim();
        if (!text || isLoading) return;

        setIsLoading(true);
        setPrompt(text);
        setResponse("");

        try {
            const res = await fetch(SUPABASE_FUNCTION_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);

            const data = await res.json();
            const botText: string | undefined = data?.choices?.[0]?.message?.content;
            if (!botText) throw new Error("Empty response");

            setResponse(botText);
            setPrompt("");
        } catch (error) {
            console.error("Error calling the portfolio bot:", error);
            setResponse(t("chat.error"));
        } finally {
            setIsLoading(false);
        }
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        void ask(prompt);
    }

    return (
        <section id="chat" className="py-16 px-6 max-w-6xl mx-auto scroll-mt-20">
            <div className="rounded-[2rem] border border-slate-800 bg-slate-900/75 shadow-2xl shadow-slate-950/30 p-6 sm:p-8 backdrop-blur-xl">
                <div className="mb-8">
                    <p className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-purple-400/80 mb-2">
                        <Sparkles size={14} aria-hidden />
                        {t("chat.kicker")}
                    </p>
                    <h2 className="text-3xl font-bold text-white">{t("chat.title")}</h2>
                    <p className="mt-2 text-slate-400 max-w-2xl">{t("chat.subtitle")}</p>
                </div>

                <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-[1fr_auto] items-end">
                    <label htmlFor="prompt" className="sr-only">{t("chat.question")}</label>
                    <input
                        id="prompt"
                        type="text"
                        name="prompt"
                        value={prompt}
                        disabled={isLoading}
                        maxLength={500}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder={isLoading ? t("chat.thinking") : t("chat.placeholder")}
                        className="w-full rounded-3xl border border-slate-700 bg-slate-950/70 px-5 py-4 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="inline-flex justify-center rounded-3xl bg-purple-500 px-6 py-4 text-sm font-semibold text-white transition hover:bg-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400 disabled:bg-purple-800 disabled:text-slate-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? t("chat.sending") : t("chat.send")}
                    </button>
                </form>

                {Array.isArray(suggestions) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                        {suggestions.map((s) => (
                            <button
                                key={s}
                                type="button"
                                disabled={isLoading}
                                onClick={() => void ask(s)}
                                className="rounded-full border border-slate-700 bg-slate-950/50 px-3.5 py-1.5 text-sm text-slate-300 hover:border-purple-500/60 hover:text-white transition-colors disabled:opacity-50"
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                )}

                <div
                    className="mt-8 rounded-3xl border border-slate-800 bg-slate-950/80 p-6 text-slate-100"
                    aria-live="polite"
                    aria-busy={isLoading}
                >
                    <h3 className="text-xl font-semibold text-white mb-4">{t("chat.response")}</h3>
                    {response ? (
                        <div className="max-w-none space-y-4 text-slate-200 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_a]:text-purple-400 [&_a]:underline [&_strong]:text-white">
                            <ReactMarkdown>{response}</ReactMarkdown>
                        </div>
                    ) : isLoading ? (
                        <div className="space-y-3 animate-pulse" aria-label={t("chat.generating")}>
                            <div className="h-3 rounded bg-slate-800 w-11/12" />
                            <div className="h-3 rounded bg-slate-800 w-9/12" />
                            <div className="h-3 rounded bg-slate-800 w-10/12" />
                        </div>
                    ) : (
                        <p className="text-slate-500">{t("chat.empty")}</p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Chat;
