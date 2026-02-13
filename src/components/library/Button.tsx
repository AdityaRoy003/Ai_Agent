import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'link'; // Added 'link' variant
    size?: 'default' | 'sm' | 'lg' | 'icon'; // Changed 'md' to 'default'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'default', ...props }, ref) => { // Changed default size to 'default'
        const variants = {
            primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-500/10', // Updated primary styling
            secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200', // Updated secondary styling
            outline: 'border border-slate-200 bg-white hover:bg-slate-50 text-slate-700', // Updated outline styling
            ghost: 'hover:bg-slate-100 text-slate-600 hover:text-slate-900', // Updated ghost styling
            danger: 'bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/10', // Updated danger styling
            link: 'text-blue-600 underline-offset-4 hover:underline', // Added link variant
        }

        const sizes = {
            default: 'h-11 px-6 py-2', // Changed 'md' to 'default' and updated styling
            sm: 'h-9 rounded-lg px-4 text-xs', // Updated sm styling
            lg: 'h-14 rounded-2xl px-10 text-base', // Updated lg styling
            icon: 'h-10 w-10', // Kept icon styling
        }

        return (
            <button
                className={cn(
                    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400 disabled:pointer-events-none disabled:opacity-50',
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
