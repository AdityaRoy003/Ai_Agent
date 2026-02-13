"use client";

import React, { useState, useEffect, useRef } from "react";
import { Send, RotateCcw, Code, Eye, Sparkles, User, Bot, Layout, Layers, Terminal, History, ChevronRight } from "lucide-react";
import { Button } from "@/components/library/Button";
import { cn } from "@/lib/utils";
import { PreviewComponent } from "./PreviewComponent";
import Editor from "react-simple-code-editor";
import Prism from "prismjs";
import { motion, AnimatePresence } from "framer-motion";

import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-tsx";

export default function Workbench() {
    const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string; explanation?: string; plan?: any }[]>([
        { role: "assistant", content: "Hello! I am your AI UI Architect. Describe the interface you'd like to build using our premium component library." },
    ]);
    const [input, setInput] = useState("");
    const [code, setCode] = useState("");
    const [explanation, setExplanation] = useState("");
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState<{ code: string; explanation: string; timestamp: string }[]>([]);

    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading]);

    const handleSend = async (manualPrompt?: string) => {
        if ((!input.trim() && !manualPrompt) || loading) return;

        const userMessage = manualPrompt || input;
        if (!manualPrompt) setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
        setInput("");
        setLoading(true);

        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt: userMessage, currentCode: code }),
            });

            const data = await response.json();
            if (data.error) throw new Error(data.error);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: "The architectural blueprint has been updated.",
                    explanation: data.explanation,
                    plan: data.plan
                }
            ]);

            // Capture history before update
            if (code) {
                setHistory((prev) => [...prev, {
                    code,
                    explanation: explanation || "Initial Draft",
                    timestamp: new Date().toLocaleTimeString()
                }]);
            }

            setCode(data.code);
            setExplanation(data.explanation);
        } catch (error: any) {
            setMessages((prev) => [...prev, { role: "assistant", content: `System Alert: ${error.message}` }]);
        } finally {
            setLoading(false);
        }
    };

    const handleRollback = (index: number) => {
        const item = history[index];
        setCode(item.code);
        setExplanation(item.explanation);
        setHistory((prev) => prev.slice(0, index)); // Roll back to this point
    };

    const handleRegenerate = async () => {
        const lastUserMessage = [...messages].reverse().find(m => m.role === "user");
        if (lastUserMessage) {
            handleSend(lastUserMessage.content);
        }
    };

    return (
        <div className="flex h-screen bg-[#020617] overflow-hidden font-sans text-slate-200">
            {/* 1. Left Panel: Chat AI & History */}
            <motion.div
                initial={{ x: -400 }}
                animate={{ x: 0 }}
                className="w-[380px] flex flex-col border-r border-slate-800/60 bg-slate-950/80 backdrop-blur-2xl z-30"
            >
                <div className="p-6 border-b border-slate-800/50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                            <Sparkles className="w-5 h-5" />
                        </div>
                        <h1 className="font-bold text-base tracking-tight text-white font-outfit">UI Architect</h1>
                    </div>
                    <div className="flex gap-1.5">
                        <Button variant="ghost" size="icon" onClick={handleRegenerate} disabled={loading || messages.length <= 1} className="w-8 h-8 rounded-lg border border-slate-800">
                            <Sparkles className="w-4 h-4" />
                        </Button>
                    </div>
                </div>

                {/* History Section (New) */}
                <div className="px-6 py-4 border-b border-slate-800/40">
                    <div className="flex items-center gap-2 mb-4">
                        <History className="w-3.5 h-3.5 text-slate-500" />
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Version Timeline</span>
                    </div>
                    <div className="space-y-2 max-h-32 overflow-auto scrollbar-hide">
                        {history.length === 0 ? (
                            <p className="text-[10px] text-slate-600 italic">No previous versions...</p>
                        ) : (
                            history.map((item, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleRollback(i)}
                                    className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-900/40 border border-slate-800/40 hover:bg-slate-800 transition-all group"
                                >
                                    <div className="flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-blue-500" />
                                        <span className="text-[10px] text-slate-400 font-medium tracking-tight">Version {i + 1}</span>
                                    </div>
                                    <span className="text-[9px] text-slate-600 group-hover:text-slate-400 transition-colors">{item.timestamp}</span>
                                </button>
                            ))
                        )}
                    </div>
                </div>

                <div className="flex-1 overflow-auto p-6 space-y-6 scrollbar-hide">
                    {messages.map((m, i) => (
                        <div key={i} className={cn("flex flex-col gap-2", m.role === "user" ? "items-end" : "items-start")}>
                            <div className={cn(
                                "max-w-[90%] rounded-2xl p-3.5 text-xs leading-relaxed shadow-sm",
                                m.role === "user"
                                    ? "bg-blue-600 text-white rounded-tr-none"
                                    : "bg-slate-900 border border-slate-800 text-slate-300 rounded-tl-none"
                            )}>
                                {m.content}
                            </div>
                            {m.plan && (
                                <div className="mt-1 w-full max-w-[95%]">
                                    <details className="bg-slate-900/30 border border-slate-800/50 rounded-xl overflow-hidden group">
                                        <summary className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-800/30 transition-colors flex items-center gap-2">
                                            <Layers className="w-3 h-3 text-indigo-400" />
                                            Architect's Plan
                                        </summary>
                                        <div className="p-3 border-t border-slate-800/30 bg-slate-950/50">
                                            <pre className="text-[9px] text-indigo-300 font-mono whitespace-pre-wrap leading-tight">
                                                {JSON.stringify(m.plan, null, 2)}
                                            </pre>
                                        </div>
                                    </details>
                                </div>
                            )}
                            {m.explanation && (
                                <div className="mt-1 text-[11px] leading-relaxed text-slate-400 bg-slate-900/50 border border-slate-800/50 p-3 rounded-xl max-w-[95%]">
                                    <span className="font-bold text-blue-400 block mb-1 text-[9px] uppercase tracking-widest">Analysis</span>
                                    {m.explanation}
                                </div>
                            )}
                        </div>
                    ))}
                    {loading && (
                        <div className="flex gap-2 items-center bg-slate-900/50 p-3 rounded-xl border border-slate-800/50 w-fit">
                            <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
                            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest animate-pulse">Computing...</span>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                <div className="p-6 border-t border-slate-800/50 bg-slate-950/80">
                    <form className="flex items-end gap-3" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Describe your UI..."
                            className="flex-1 bg-slate-900/50 border border-slate-800 p-3 h-28 rounded-xl text-sm transition-all focus:border-blue-500/50 outline-none text-white resize-none"
                            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                        />
                        <button type="submit" disabled={loading || !input.trim()} className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-500 transition-all shrink-0">
                            <Send className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </motion.div>

            {/* 2. Middle Panel: Editable Source Code */}
            <div className="w-1/3 min-w-[300px] flex flex-col border-r border-slate-800/60 bg-slate-950 z-20">
                <div className="h-14 border-b border-slate-800/50 flex items-center px-6 gap-3 bg-slate-900/20">
                    <Terminal className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Source_Blueprint.tsx</span>
                    <div className="ml-auto px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-[9px] font-bold text-blue-400">EDITABLE</div>
                </div>
                <div className="flex-1 overflow-auto bg-[#010409] font-mono text-[13px] leading-relaxed">
                    <Editor
                        value={code}
                        onValueChange={setCode}
                        highlight={(code) => Prism.highlight(code, Prism.languages.tsx || Prism.languages.javascript, 'tsx')}
                        padding={24}
                        style={{ fontFamily: '"Fira Code", monospace', minHeight: "100%" }}
                        className="focus:outline-none"
                    />
                </div>
            </div>

            {/* 3. Right Panel: Live Preview Rendering */}
            <div className="flex-1 flex flex-col bg-slate-100 min-w-0">
                <div className="h-14 border-b border-slate-300 flex items-center px-6 gap-3 bg-white shadow-sm z-10">
                    <Eye className="w-4 h-4 text-slate-400" />
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Real-Time Environment</span>
                </div>
                <div className="flex-1 overflow-hidden relative">
                    <div className="absolute inset-0 overflow-auto p-12 flex justify-center bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px]">
                        <div className="w-full max-w-5xl h-fit min-h-full bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden relative group">
                            <PreviewComponent code={code} />

                            {/* Interactive Overlay Hint */}
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="bg-emerald-500 text-white text-[9px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> FULLY INTERACTIVE
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
