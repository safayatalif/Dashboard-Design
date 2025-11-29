"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BarChart3, Settings, LogOut, Users, Mail, PieChart } from "lucide-react";
import { cn } from "@/lib/utils";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
    { icon: Users, label: "Customers", href: "/dashboard/customers" },
    { icon: Mail, label: "Messages", href: "/dashboard/messages" },
    { icon: PieChart, label: "Reports", href: "/dashboard/reports" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-sidebar border-r border-border h-screen flex flex-col p-4 fixed left-0 top-0 z-50 hidden md:flex">
            <div className="flex items-center gap-3 mb-10 px-2 mt-2">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
                    <span className="text-white font-bold text-xl">D</span>
                </div>
                <h1 className="text-2xl font-bold text-white tracking-tight">DashBoard</h1>
            </div>

            <nav className="flex-1 space-y-2">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname?.startsWith(item.href));
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-300 group relative overflow-hidden",
                                isActive
                                    ? "bg-primary text-white shadow-lg shadow-primary/25"
                                    : "text-muted hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <item.icon size={22} className={cn("transition-colors relative z-10", isActive ? "text-white" : "text-muted group-hover:text-white")} />
                            <span className="font-medium relative z-10">{item.label}</span>
                            {isActive && (
                                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-6 border-t border-border">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-muted hover:bg-red-500/10 hover:text-red-500 transition-all duration-200"
                >
                    <LogOut size={22} />
                    <span className="font-medium">Logout</span>
                </Link>
            </div>
        </aside>
    );
}
