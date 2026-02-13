import React from "react"
import { cn } from "@/lib/utils"

const Navbar = React.forwardRef<
    HTMLElement,
    React.HTMLAttributes<HTMLElement> & { active?: any }
>(({ className, active, ...props }, ref) => (
    <nav
        ref={ref}
        className={cn("flex h-16 items-center border-b border-slate-100 bg-white/80 backdrop-blur-md px-6 z-10 sticky top-0", className)}
        {...props}
    />
))
Navbar.displayName = "Navbar"

const NavbarBrand = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("text-lg font-bold text-slate-900 font-outfit tracking-tight", className)} {...props} />
    )
)
NavbarBrand.displayName = "NavbarBrand"

const NavbarContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn("flex flex-1 items-center justify-end space-x-4", className)} {...props} />
    )
)
NavbarContent.displayName = "NavbarContent"

export { Navbar, NavbarBrand, NavbarContent }
