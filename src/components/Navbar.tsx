import { Search, Bell, Mail } from "lucide-react";

export default function Navbar() {
    return (
        <header className="h-20 border-b border-border bg-background/80 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-8 w-full">
            {/* Search */}
            <div className="relative w-96 hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={20} />
                <input
                    type="text"
                    placeholder="Search..."
                    className="w-full bg-card border border-border rounded-full pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-muted/50"
                />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-6 ml-auto">
                <button className="relative text-muted hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
                    <Bell size={22} />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-primary rounded-full border-2 border-background"></span>
                </button>
                <button className="relative text-muted hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
                    <Mail size={22} />
                    <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-background"></span>
                </button>

                <div className="flex items-center gap-3 pl-6 border-l border-border">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-white">Safayat Hossen</p>
                        <p className="text-xs text-muted">Admin</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary p-[2px] cursor-pointer hover:scale-105 transition-transform">
                        <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}
