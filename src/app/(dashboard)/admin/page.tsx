"use client";

import { Shield, Users, Activity, AlertOctagon, MoreHorizontal } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const users = [
    { id: 1, name: "Alice Freeman", role: "Client", status: "Active", risk: "Low" },
    { id: 2, name: "Bob Smith", role: "Consultant", status: "Active", risk: "Low" },
    { id: 3, name: "Charlie Root", role: "Client", status: "Suspended", risk: "High" },
    { id: 4, name: "Dave Null", role: "Client", status: "Active", risk: "Medium" },
    { id: 5, name: "Eve Mal", role: "Consultant", status: "Under Review", risk: "Critical" },
];

export default function AdminPanel() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-orbitron font-bold text-white mb-2 flex items-center gap-2">
                    <Shield className="w-6 h-6 text-red-500" /> System Administration
                </h1>
                <p className="text-muted-foreground text-sm">Oversee platform activity and user compliance.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard title="Total Users" value="1,240" trend="+5%" icon={Users} color="blue" />
                <StatCard title="Active Threats" value="3" trend="-2" icon={AlertOctagon} color="red" />
                <StatCard title="System Load" value="42%" trend="Normal" icon={Activity} color="green" />
                <StatCard title="Revenue" value="$12k" trend="+8%" icon={Shield} color="yellow" />
            </div>

            {/* User Management Table */}
            <GlassCard className="overflow-hidden">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-semibold text-white">User Management</h3>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            placeholder="Search user..."
                            className="bg-black/20 border border-white/10 rounded px-3 py-1 text-xs text-white focus:outline-none"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead>
                            <tr className="border-b border-white/10 text-muted-foreground">
                                <th className="pb-3 pl-2">User</th>
                                <th className="pb-3">Role</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">Risk Score</th>
                                <th className="pb-3 text-right pr-2">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {users.map((user) => (
                                <tr key={user.id} className="group hover:bg-white/5 transition-colors">
                                    <td className="py-3 pl-2 font-medium text-white">{user.name}</td>
                                    <td className="py-3 text-muted-foreground">{user.role}</td>
                                    <td className="py-3">
                                        <StatusBadge status={user.status} />
                                    </td>
                                    <td className="py-3">
                                        <span
                                            className={`
                        text-xs font-mono px-2 py-0.5 rounded border
                        ${user.risk === "Low" ? "border-green-500/30 text-green-400 bg-green-500/10" :
                                                    user.risk === "Medium" ? "border-yellow-500/30 text-yellow-400 bg-yellow-500/10" :
                                                        "border-red-500/30 text-red-400 bg-red-500/10"}
                      `}
                                        >
                                            {user.risk}
                                        </span>
                                    </td>
                                    <td className="py-3 text-right pr-2">
                                        <button className="text-muted-foreground hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </GlassCard>
        </div>
    );
}

function StatCard({ title, value, trend, icon: Icon, color }: any) {
    const colors = {
        blue: "text-blue-500 bg-blue-500/10",
        red: "text-red-500 bg-red-500/10",
        green: "text-green-500 bg-green-500/10",
        yellow: "text-yellow-500 bg-yellow-500/10",
    };

    return (
        <div className="bg-white/5 border border-white/5 rounded-lg p-4 flex items-center gap-4">
            <div className={`p-3 rounded-full ${colors[color as keyof typeof colors]}`}>
                <Icon className="w-5 h-5" />
            </div>
            <div>
                <p className="text-xs text-muted-foreground">{title}</p>
                <div className="flex items-end gap-2">
                    <span className="text-xl font-bold text-white">{value}</span>
                    <span className={`text-xs ${trend.includes("+") ? "text-green-400" : trend.includes("-") ? "text-red-400" : "text-muted-foreground"}`}>
                        {trend}
                    </span>
                </div>
            </div>
        </div>
    )
}

function StatusBadge({ status }: { status: string }) {
    if (status === "Active") return <span className="text-xs text-green-400">● Active</span>;
    if (status === "Suspended") return <span className="text-xs text-red-400">● Suspended</span>;
    return <span className="text-xs text-yellow-400">● {status}</span>;
}
