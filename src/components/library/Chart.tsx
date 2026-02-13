import * as React from "react"
import { cn } from "@/lib/utils"

export interface ChartProps extends React.HTMLAttributes<HTMLDivElement> {
    data?: any[];
    type?: 'bar' | 'line' | 'pie';
}

const Chart = ({ className, type = 'bar', data = [], ...props }: ChartProps) => {
    return (
        <div
            className={cn("flex aspect-video w-full flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 p-4", className)}
            {...props}
        >
            <div className="text-slate-500 font-medium">[ {type.toUpperCase()} CHART ]</div>
            <div className="mt-2 flex h-24 items-end gap-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                        key={i}
                        className="w-4 bg-blue-500 rounded-t-sm"
                        style={{ height: `${Math.random() * 100}%`, opacity: 0.2 + (i * 0.1) }}
                    />
                ))}
            </div>
            <div className="mt-2 text-xs text-slate-400 italic">Mocked data visualization</div>
        </div>
    )
}

export { Chart }
