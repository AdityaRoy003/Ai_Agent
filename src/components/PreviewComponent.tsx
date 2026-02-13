"use client";

import React, { useMemo } from "react";
import * as Components from "@/components/library";
import { cn } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import * as Babel from "@babel/standalone";

interface PreviewComponentProps {
    code: string;
}

const ALLOWED_COMPONENTS = [
    "Button", "Card", "CardHeader", "CardTitle", "CardContent", "CardFooter",
    "Input", "Table", "TableHeader", "TableBody", "TableHead", "TableRow", "TableCell",
    "Navbar", "NavbarBrand", "NavbarContent",
    "Sidebar", "SidebarHeader", "SidebarContent", "SidebarFooter", "SidebarItem", "SidebarTitle",
    "Chart", "Modal", "React", "cn",
    // Hooks
    "useState", "useEffect", "useMemo", "useCallback", "useRef", "useContext",
    // Common Types/Namespaces often used in JSX/TSX
    "ChangeEvent", "FormEvent", "MouseEvent", "KeyboardEvent", "FocusEvent",
    "HTMLInputElement", "HTMLTextAreaElement", "HTMLButtonElement",
    "HTMLDivElement", "HTMLSelectElement", "HTMLFormElement",
    "HTMLImageElement", "HTMLAnchorElement", "HTMLSpanElement",
    "HTMLTableElement", "HTMLTableRowElement", "HTMLTableCellElement"
];

export function PreviewComponent({ code }: PreviewComponentProps) {
    const Component = useMemo(() => {
        if (!code) return null;

        try {
            // 1. Robust code extraction - Only try to render if we find a code block
            const codeMatch = code.match(/```(?:tsx|jsx|javascript|typescript|js|ts)?\s*([\s\S]*?)```/);

            // If no backticks found, we might have received just the code or just conversation
            // We'll try to guess if it's code by looking for keywords
            let rawCode = "";
            if (codeMatch) {
                rawCode = codeMatch[1].trim();
            } else {
                // If it looks like a component (has function/export/React), we'll try to render it
                if (code.includes("export") || code.includes("function") || code.includes("return") || code.includes("<")) {
                    rawCode = code.trim();
                } else {
                    // It's likely just conversation
                    throw new Error("No renderable code found in AI response.");
                }
            }

            const cleanCode = rawCode
                .replace(/import\s+[\s\S]*?from\s+["'][\s\S]*?["'];?/g, "") // Remove imports
                .replace(/default\s+export\s+default/g, "export default") // Fix hallucination #1
                .replace(/export\s+default\s+export/g, "export default") // Fix hallucination #2
                .replace(/export\s+default\s+export\s+default/g, "export default") // Fix hallucination #3
                .trim();

            if (!cleanCode) throw new Error("Extracted code is empty.");

            // 1.5 Safety: Component Whitelisting
            // Simple regex to find potential component-like Capitalized identifiers
            const usedComponents = [...cleanCode.matchAll(/<([A-Z]\w+)/g)].map(m => m[1]);
            const illegal = usedComponents.filter(c => !ALLOWED_COMPONENTS.includes(c));
            if (illegal.length > 0) {
                throw new Error(`Safety Violation: The following non-deterministic components were detected: ${illegal.join(", ")}`);
            }

            // 1.6 Safety: No Inline Styles or Arbitrary Tailwind
            if (cleanCode.includes("style={{") || cleanCode.includes("style={")) {
                throw new Error("Safety Violation: Inline styles are prohibited. Use provided components and layout wrappers.");
            }
            if (/bg-\[|text-\[|border-\[|from-\[|to-\[/.test(cleanCode)) {
                throw new Error("Safety Violation: Arbitrary Tailwind utility classes (e.g., bg-[#hex]) are prohibited. Use deterministic component props.");
            }

            // 2. Transpile JSX/TSX to JS using Babel
            // We explicitly add the transformation for modules to CommonJS to handle 'export'
            const transpiled = Babel.transform(cleanCode, {
                presets: ["react", "typescript"],
                plugins: [
                    ["transform-modules-commonjs", { "loose": true }]
                ],
                filename: "generated.tsx"
            }).code;

            if (!transpiled) throw new Error("Transformation resulted in empty code");

            // 3. Create evaluation scope
            const exports: any = {};
            const scope = {
                React,
                useState: React.useState,
                useEffect: React.useEffect,
                useMemo: React.useMemo,
                useCallback: React.useCallback,
                useRef: React.useRef,
                useContext: React.useContext,
                ...LucideIcons,
                ...Components,
                cn,
                exports,
                module: { exports },
                require: (pkg: string) => {
                    const normalizedPkg = pkg.toLowerCase();
                    if (normalizedPkg === "react") return { React, ...React };
                    if (normalizedPkg === "lucide-react") return LucideIcons;
                    if (normalizedPkg.includes("library")) return Components;
                    return null;
                }
            };

            const keys = Object.keys(scope);
            const values = Object.values(scope);

            // 4. Evaluate
            const render = new Function(...keys, transpiled);
            render(...values);

            // 5. Return the exported component
            const FinalComponent = exports.default || exports.GeneratedUI || Object.values(exports).find(v => typeof v === 'function');

            if (!FinalComponent) {
                throw new Error("No component was exported from the generated code.");
            }

            return FinalComponent;
        } catch (error) {
            console.error("Preview Error:", error);
            return () => (
                <div className="p-8 text-red-500 bg-red-50 rounded-2xl border border-red-100">
                    <h3 className="font-bold mb-2">Render Engine Log</h3>
                    <p className="text-sm mb-4">The architectural blueprint could not be processed.</p>
                    <div className="bg-white/50 p-4 rounded-xl border border-red-100/50">
                        <p className="text-xs font-mono break-words">{String(error)}</p>
                    </div>
                </div>
            );
        }
    }, [code]);

    if (!Component) return null;

    return (
        <div className="w-full h-full overflow-auto bg-white p-6">
            <Component />
        </div>
    );
}
