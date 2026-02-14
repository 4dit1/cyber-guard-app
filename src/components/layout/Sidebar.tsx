"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Shield,
    LayoutDashboard,
    Users,
    Map,
    Wrench,
    GraduationCap,
    MessageSquare,
    Settings,
    LogOut,
    AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NeonButton } from "@/components/ui/NeonButton";

const navItems = [
    { name: "Dashboard", href: "/home", icon: LayoutDashboard },
    { name: "Consultants", href: "/consultants", icon: Users },
    { name: "Threat Map", href: "/threat-map", icon: Map },
    { name: "Security Tools", href: "/tools", icon: Wrench },
    { name: "Education", href: "/training", icon: GraduationCap },
    { name: "Messages", href: "/messages", icon: MessageSquare },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 h-screen fixed left-0 top-0 border-r border-white/5 bg-background/50 backdrop-blur-xl flex flex-col z-50">
            {/* Logo */}
            <div className="p-6 border-b border-white/5 flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary animate-pulse" />
                <div>
                    <h1 className="font-orbitron font-bold text-xl tracking-wider text-white">
                        CYBER<span className="text-primary">GUARD</span>
                    </h1>
                    <p className="text-xs text-muted-foreground">Secure. Monitor. Act.</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <div className="mb-6">
                    <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                        Main Menu
                    </p>
                    <ul className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = pathname.startsWith(item.href);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                                            isActive
                                                ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_rgba(0,243,255,0.1)]"
                                                : "text-muted-foreground hover:text-white hover:bg-white/5"
                                        )}
                                    >
                                        <item.icon className={cn("w-5 h-5", isActive && "text-primary")} />
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                {/* Settings Section */}
                <div>
                    <p className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                        System
                    </p>
                    <ul className="space-y-1">
                        <li>
                            <Link
                                href="/consultant"
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-all text-blue-400"
                            >
                                <Users className="w-5 h-5" />
                                Consultant Area
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/admin"
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-all text-red-400"
                            >
                                <Shield className="w-5 h-5" />
                                Admin Panel
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/settings"
                                className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-all"
                            >
                                <Settings className="w-5 h-5" />
                                Settings
                            </Link>
                        </li>
                        <li>
                            <button
                                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all text-left"
                            >
                                <LogOut className="w-5 h-5" />
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* Emergency Action */}
            <div className="p-4 border-t border-white/5 bg-gradient-to-t from-red-900/10 to-transparent">
                <NeonButton variant="danger" className="w-full group">
                    <AlertTriangle className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                    Report Incident
                </NeonButton>
            </div>
        </aside>
    );
}
