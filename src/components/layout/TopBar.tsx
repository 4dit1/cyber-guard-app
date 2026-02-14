"use client";

import { Bell, Search, User, ShieldCheck } from "lucide-react";
import { NeonButton } from "@/components/ui/NeonButton";

export function TopBar() {
    return (
        <header className="h-20 border-b border-white/5 bg-background/50 backdrop-blur-md px-8 flex items-center justify-between sticky top-0 z-40">
            {/* Search Bar */}
            <div className="flex-1 max-w-xl relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                    type="text"
                    placeholder="Search threats, consultants, or tools..."
                    className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/50"
                />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 ml-4">
                {/* Status */}
                <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    <span className="text-xs font-mono text-green-400">SYSTEM SECURE</span>
                </div>

                {/* Notifications */}
                <button className="relative p-2 rounded-full hover:bg-white/5 text-muted-foreground hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
                </button>

                {/* Profile */}
                <div className="flex items-center gap-3 pl-6 border-l border-white/10">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-semibold text-white">Alex Chen</p>
                        <p className="text-xs text-muted-foreground">Premium Client</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-blue-600 p-[1px]">
                        <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                            <User className="w-5 h-5 text-primary" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
