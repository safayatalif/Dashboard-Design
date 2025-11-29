import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardCardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    trend: string;
    trendUp: boolean;
    color?: string;
}

export default function DashboardCard({ title, value, icon: Icon, trend, trendUp, color = "text-primary" }: DashboardCardProps) {
    return (
        <div className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 group hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl bg-white/5 group-hover:bg-white/10 transition-colors", color)}>
                    <Icon size={24} />
                </div>
                <span className={cn("text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1", trendUp ? "bg-secondary/10 text-secondary" : "bg-red-500/10 text-red-500")}>
                    {trendUp ? "+" : ""}{trend}
                </span>
            </div>
            <div>
                <h3 className="text-muted text-sm font-medium mb-1">{title}</h3>
                <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
            </div>
        </div>
    )
}
