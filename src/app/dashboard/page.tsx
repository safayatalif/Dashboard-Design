import { Users, DollarSign, ShoppingBag, Activity } from "lucide-react";
import DashboardCard from "@/components/DashboardCard";
import AnalyticsChart from "@/components/AnalyticsChart";
import RecentTransactions from "@/components/RecentTransactions";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Dashboard Overview</h1>
                    <p className="text-muted">Welcome back, here's what's happening today.</p>
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-lg shadow-primary/25 hover:scale-105 active:scale-95">
                    Download Report
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                    title="Total Revenue"
                    value="$54,239"
                    icon={DollarSign}
                    trend="12%"
                    trendUp={true}
                    color="text-primary"
                />
                <DashboardCard
                    title="Total Users"
                    value="2,543"
                    icon={Users}
                    trend="8%"
                    trendUp={true}
                    color="text-blue-500"
                />
                <DashboardCard
                    title="New Orders"
                    value="1,254"
                    icon={ShoppingBag}
                    trend="3%"
                    trendUp={false}
                    color="text-orange-500"
                />
                <DashboardCard
                    title="Active Sessions"
                    value="12,423"
                    icon={Activity}
                    trend="5%"
                    trendUp={true}
                    color="text-secondary"
                />
            </div>

            {/* Charts & Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <AnalyticsChart />
                </div>
                <div className="lg:col-span-1">
                    <RecentTransactions />
                </div>
            </div>
        </div>
    );
}
