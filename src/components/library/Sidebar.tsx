import React from "react"
import { cn } from "@/lib/utils"

const Sidebar = React.forwardRef<
    HTMLElement,
    React.HTMLAttributes<HTMLElement> & { active?: any; variant?: any }
>(({ className, active, variant, ...props }, ref) => (
    <aside
        ref={ref}
        className={cn("hidden lg:flex w-72 flex-col border-r border-slate-100 bg-white z-20", className)}
        {...props}
    />
))
Sidebar.displayName = "Sidebar"

const SidebarHeader = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { active?: any }
>(({ className, active, ...props }, ref) => (
    <div ref={ref} className={cn("flex h-16 items-center px-6 border-b border-slate-50", className)} {...props} />
))
SidebarHeader.displayName = "SidebarHeader"

const SidebarContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { active?: any }
>(({ className, active, ...props }, ref) => (
    <div ref={ref} className={cn("flex-1 overflow-auto p-4 space-y-1", className)} {...props} />
))
SidebarContent.displayName = "SidebarContent"

const SidebarFooter = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { active?: any }
>(({ className, active, ...props }, ref) => (
    <div ref={ref} className={cn("p-4 border-t border-slate-50", className)} {...props} />
))
SidebarFooter.displayName = "SidebarFooter"

const SidebarItem = React.forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }
>(({ className, active, ...props }, ref) => (
    <button
        ref={ref}
        className={cn(
            "flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-all select-none",
            active
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
            className
        )}
        {...props}
    />
))
SidebarItem.displayName = "SidebarItem"

const SidebarTitle = React.forwardRef<
    HTMLHeadingElement,
    React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
    <h4
        ref={ref}
        className={cn("px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400", className)}
        {...props}
    />
))
SidebarTitle.displayName = "SidebarTitle"

export {
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarItem,
    SidebarTitle,
}
