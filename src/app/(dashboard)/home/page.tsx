"use client";

import { motion } from "framer-motion";
import {
    ShieldCheck,
    AlertTriangle,
    Activity,
    Lock,
    Wifi,
    Smartphone,
    ChevronRight,
    ScanLine
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { cn } from "@/lib/utils";

export default function DashboardHome() {
    return (
        <div className="space-y-8">
            {/* Welcome & Status Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-orbitron font-bold text-white mb-1">
                        Welcome back, <span className="text-primary glow-text">Alex</span>
                    </h1>
                    <p className="text-muted-foreground">
                        System Analysis: <span className="text-green-400 font-mono">SECURE</span> • Last Scan: 2 hours ago
                    </p>
                </div>
                <NeonButton className="shadow-[0_0_20px_rgba(0,243,255,0.3)]">
                    <ScanLine className="w-4 h-4 mr-2 animate-pulse" />
                    Run Deep Scan
                </NeonButton>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Risk Score */}
                <GlassCard className="col-span-1 md:col-span-1 border-primary/30 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <h3 className="text-muted-foreground font-medium mb-4 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-primary" /> Security Score
                    </h3>
                    <div className="flex items-end gap-2">
                        <span className="text-6xl font-orbitron font-bold text-white tracking-tighter">
                            85
                        </span>
                        <span className="text-xl text-muted-foreground mb-2">/100</span>
                    </div>
                    <div className="w-full h-2 bg-white/10 rounded-full mt-4 overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "85%" }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-primary to-blue-600 shadow-[0_0_10px_rgba(0,243,255,0.5)]"
                        />
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                        Top 5% of secure users. Keep it up.
                    </p>
                </GlassCard>

                {/* Status Indicators */}
                <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <StatusCard
                        icon={Wifi}
                        title="Network"
                        status="Protected"
                        color="green"
                        detail="AES-256 Encrypted"
                    />
                    <StatusCard
                        icon={Lock}
                        title="Identity"
                        status="Monitored"
                        color="blue"
                        detail="No breaches found"
                    />
                    <StatusCard
                        icon={Smartphone}
                        title="Devices"
                        status=" 2 Active"
                        color="yellow"
                        detail="Update pending (1)"
                    />
                </div>
            </div>

            {/* Two Column Layout: Feed & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Threat Feed */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-orbitron font-semibold text-white flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-accent" />
                            Recent Threats
                        </h2>
                        <button className="text-xs text-primary hover:text-white transition-colors">
                            View All
                        </button>
                    </div>

                    <div className="space-y-4">
                        <ThreatItem
                            type="Phishing Attempt"
                            source="Suspicious Email"
                            time="14 mins ago"
                            severity="high"
                        />
                        <ThreatItem
                            type="Port Scan"
                            source="IP 192.168.x.x"
                            time="2 hours ago"
                            severity="medium"
                        />
                        <ThreatItem
                            type="Weak Password"
                            source="Linkedin Account"
                            time="Yesterday"
                            severity="low"
                        />
                    </div>
                </div>

                {/* Quick Actions & Tips */}
                <div className="space-y-6">
                    <h2 className="text-xl font-orbitron font-semibold text-white">Quick Actions</h2>
                    <div className="grid grid-cols-1 gap-3">
                        <ActionCard title="Check Password Strength" subtitle="Prevent brute force attacks" />
                        <ActionCard title="Setup 2FA" subtitle="Secure your accounts" />
                        <ActionCard title="Dark Web Scan" subtitle="Check for leaked emails" />
                    </div>

                    <GlassCard className="bg-gradient-to-br from-primary/5 to-transparent border-primary/20">
                        <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-primary" /> Daily Tip
                        </h4>
                        <p className="text-sm text-muted-foreground">
                            Enable automatic updates on all mobile devices to patch zero-day vulnerabilities immediately.
                        </p>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}

// Sub-components for cleaner code
interface StatusCardProps {
    icon: React.ElementType;
    title: string;
    status: string;
    color: "green" | "blue" | "yellow";
    detail: string;
}

function StatusCard({ icon: Icon, title, status, color, detail }: StatusCardProps) {
    const colorMap = {
        green: "text-green-400 border-green-500/20 bg-green-500/5",
        blue: "text-blue-400 border-blue-500/20 bg-blue-500/5",
        yellow: "text-yellow-400 border-yellow-500/20 bg-yellow-500/5",
    };

    return (
        <GlassCard className={cn("flex flex-col justify-between h-full", colorMap[color])}>
            <div className="flex justify-between items-start mb-4">
                <Icon className="w-6 h-6 opacity-80" />
                <div className={cn("w-2 h-2 rounded-full animate-pulse bg-current")} />
            </div>
            <div>
                <p className="text-xs font-medium opacity-70 uppercase tracking-wider">{title}</p>
                <h4 className="text-lg font-bold text-white mt-1">{status}</h4>
                <p className="text-[10px] opacity-60 mt-1">{detail}</p>
            </div>
        </GlassCard>
    );
}

interface ThreatItemProps {
    type: string;
    source: string;
    time: string;
    severity: "high" | "medium" | "low";
}

function ThreatItem({ type, source, time, severity }: ThreatItemProps) {
    const severityColor = {
        high: "text-red-500 bg-red-500/10 border-red-500/20",
        medium: "text-yellow-500 bg-yellow-500/10 border-yellow-500/20",
        low: "text-blue-500 bg-blue-500/10 border-blue-500/20",
    };

    return (
        <GlassCard hoverEffect className="flex items-center justify-between p-4 bg-black/20">
            <div className="flex items-center gap-4">
                <div className={cn("p-2 rounded-lg border", severityColor[severity])}>
                    <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                    <h4 className="text-sm font-semibold text-white">{type}</h4>
                    <p className="text-xs text-muted-foreground">{source}</p>
                </div>
            </div>
            <div className="text-right">
                <span className={cn("text-[10px] font-mono px-2 py-1 rounded border uppercase", severityColor[severity])}>
                    {severity}
                </span>
                <p className="text-[10px] text-muted-foreground mt-1">{time}</p>
            </div>
        </GlassCard>
    );
}

function ActionCard({ title, subtitle }: any) {
    return (
        <button className="w-full text-left p-4 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 hover:border-primary/30 transition-all group">
            <div className="flex justify-between items-center">
                <div>
                    <h4 className="text-sm font-medium text-white group-hover:text-primary transition-colors">{title}</h4>
                    <p className="text-xs text-muted-foreground">{subtitle}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
            </div>
        </button>
    );
}
