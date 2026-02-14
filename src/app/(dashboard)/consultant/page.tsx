"use client";

import { useState } from "react";
import { DollarSign, Calendar, Clock, User, CheckCircle, XCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";

export default function ConsultantDashboard() {
    const [isOnline, setIsOnline] = useState(true);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-orbitron font-bold text-white mb-2">My Workspace</h1>
                    <p className="text-muted-foreground text-sm">Manage sessions and track earnings.</p>
                </div>
                <div className="flex items-center gap-3 bg-black/40 px-4 py-2 rounded-full border border-white/10">
                    <span className={`w-3 h-3 rounded-full ${isOnline ? "bg-green-500 animate-pulse" : "bg-red-500"}`} />
                    <span className="text-sm font-medium text-white">{isOnline ? "Online" : "Offline"}</span>
                    <button
                        onClick={() => setIsOnline(!isOnline)}
                        className="ml-2 text-xs text-primary hover:underline"
                    >
                        Toggle
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Earnings Card */}
                <GlassCard className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-500/10 rounded-lg">
                            <DollarSign className="w-6 h-6 text-green-500" />
                        </div>
                        <h3 className="font-semibold text-white">This Month</h3>
                    </div>
                    <div className="text-4xl font-orbitron font-bold text-white tracking-widest">
                        $4,250<span className="text-lg text-muted-foreground">.00</span>
                    </div>
                    <p className="text-xs text-green-400">+12% from last month</p>
                </GlassCard>

                {/* Sessions Card */}
                <GlassCard className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <Calendar className="w-6 h-6 text-blue-500" />
                        </div>
                        <h3 className="font-semibold text-white">Scheduled</h3>
                    </div>
                    <div className="text-4xl font-orbitron font-bold text-white">
                        8
                    </div>
                    <p className="text-xs text-muted-foreground">Next session in 2 hours</p>
                </GlassCard>

                {/* Rating Card */}
                <GlassCard className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-yellow-500/10 rounded-lg">
                            <User className="w-6 h-6 text-yellow-500" />
                        </div>
                        <h3 className="font-semibold text-white">Client Rating</h3>
                    </div>
                    <div className="text-4xl font-orbitron font-bold text-white">
                        4.9
                    </div>
                    <p className="text-xs text-muted-foreground">Based on 124 reviews</p>
                </GlassCard>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Upcoming Sessions */}
                <div className="space-y-4">
                    <h2 className="text-lg font-orbitron font-semibold text-white">Upcoming Sessions</h2>
                    <div className="space-y-3">
                        {[1, 2, 3].map((i) => (
                            <GlassCard key={i} className="flex items-center justify-between p-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                        <User className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white text-sm">Client #{4000 + i}</h4>
                                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                            <Clock className="w-3 h-3" />
                                            <span>Today, {2 + i}:00 PM</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <NeonButton variant="primary" className="text-xs px-3 py-1.5">Join</NeonButton>
                                    <button className="p-2 text-muted-foreground hover:text-white"><XCircle className="w-5 h-5" /></button>
                                </div>
                            </GlassCard>
                        ))}
                    </div>
                </div>

                {/* Recent Requests */}
                <div className="space-y-4">
                    <h2 className="text-lg font-orbitron font-semibold text-white">Pending Requests</h2>
                    <div className="space-y-3">
                        {[1, 2].map((i) => (
                            <GlassCard key={i} className="flex items-center justify-between p-4 border border-yellow-500/20 bg-yellow-500/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                        <User className="w-5 h-5 text-muted-foreground" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-white text-sm">Enterprise Audit</h4>
                                        <p className="text-xs text-muted-foreground">Security Review • 4 hours</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 bg-green-500/10 rounded-lg text-green-500 hover:bg-green-500/20"><CheckCircle className="w-5 h-5" /></button>
                                    <button className="p-2 bg-red-500/10 rounded-lg text-red-500 hover:bg-red-500/20"><XCircle className="w-5 h-5" /></button>
                                </div>
                            </GlassCard>
                        ))}
                        <p className="text-xs text-center text-muted-foreground pt-4">Autoreply is active for new inquiries.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
