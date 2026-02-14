"use client";

import { motion } from "framer-motion";
import { Globe, AlertTriangle, Shield, Crosshair, Wifi } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const activeThreats = [
    { id: 1, type: "DDoS Attack", region: "North America", target: "Finance Sector", severity: "critical" },
    { id: 2, type: "Ransomware", region: "Europe", target: "Healthcare", severity: "high" },
    { id: 3, type: "Data Breach", region: "Asia Pacific", target: "Retail", severity: "medium" },
    { id: 4, type: "Botnet Activity", region: "South America", target: "IoT Devices", severity: "medium" },
];

export default function ThreatMapPage() {
    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-orbitron font-bold text-white mb-2 flex items-center gap-2">
                        <Globe className="w-6 h-6 text-primary" /> Global Threat Monitor
                    </h1>
                    <p className="text-muted-foreground text-sm">Real-time surveillance of cyber activities.</p>
                </div>
                <div className="flex gap-4 text-xs font-mono">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" /> Critical
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-yellow-500" /> Warning
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-primary" /> Active Scan
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
                {/* Map Visualization */}
                <GlassCard className="lg:col-span-2 relative overflow-hidden flex items-center justify-center bg-black/40 border-primary/20">
                    {/* Radar Scan Effect */}
                    <div className="absolute inset-0 z-0">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/20 rounded-full opacity-30" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-primary/20 rounded-full opacity-30" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-primary/20 rounded-full opacity-30" />

                        {/* Rotating Scanning Line */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="absolute top-1/2 left-1/2 w-[300px] h-[300px] origin-top-left -translate-y-1/2 -translate-x-1/2 bg-gradient-to-r from-primary/20 to-transparent"
                            style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
                        />
                    </div>

                    {/* Map Content (Abstract) */}
                    <div className="relative z-10 w-full h-full p-10 opacity-60">
                        <div className="absolute top-10 right-10 flex gap-2">
                            <span className="font-mono text-xs text-primary">LIVE FEED</span>
                            <Wifi className="w-4 h-4 text-primary animate-pulse" />
                        </div>

                        {/* Simulated Threat Points */}
                        <ThreatPoint x="20%" y="30%" color="red" delay={0} />
                        <ThreatPoint x="60%" y="40%" color="yellow" delay={1} />
                        <ThreatPoint x="80%" y="60%" color="orange" delay={2} />
                        <ThreatPoint x="30%" y="70%" color="red" delay={1.5} />
                    </div>

                    <div className="absolute bottom-6 left-6 font-mono text-xs text-primary/70">
                        Scanning protocols active...<br />
                        Targeting vector: Global<br />
                        Nodes monitored: 14,205
                    </div>
                </GlassCard>

                {/* Live Feed */}
                <GlassCard className="flex flex-col h-full bg-black/20">
                    <h3 className="font-orbitron text-sm font-semibold mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-accent" /> Intelligence Feed
                    </h3>

                    <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar flex-1">
                        {activeThreats.map((threat) => (
                            <div
                                key={threat.id}
                                className="p-3 rounded bg-white/5 border border-white/5 hover:border-primary/30 transition-colors"
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-semibold text-sm text-red-400">{threat.type}</span>
                                    <Crosshair className="w-3 h-3 text-muted-foreground" />
                                </div>
                                <p className="text-xs text-muted-foreground mb-1">Target: {threat.target}</p>
                                <div className="flex justify-between items-end">
                                    <span className="text-[10px] font-mono text-primary">{threat.region}</span>
                                    <span className="text-[10px] uppercase bg-red-500/10 text-red-500 px-1.5 py-0.5 rounded border border-red-500/20">
                                        {threat.severity}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {/* Filler items for layout */}
                        {[1, 2, 3].map(i => (
                            <div key={`param-${i}`} className="p-2 border-l-2 border-white/10 pl-3">
                                <p className="text-[10px] font-mono text-muted-foreground">System check: Node {9000 + i} secure</p>
                            </div>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </div>
    );
}

function ThreatPoint({ x, y, color, delay }: { x: string, y: string, color: string, delay: number }) {
    const colors = {
        red: "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]",
        yellow: "bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]",
        orange: "bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)]",
    };

    return (
        <motion.div
            className={`absolute w-3 h-3 rounded-full ${colors[color as keyof typeof colors]}`}
            style={{ left: x, top: y }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
                scale: [1, 2, 1],
                opacity: [1, 0, 1]
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
            }}
        >
            <div className={`absolute inset-0 rounded-full animate-ping ${colors[color as keyof typeof colors]} opacity-50`} />
        </motion.div>
    );
}
